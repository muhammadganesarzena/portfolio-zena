import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export function IdCardViewer() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(3, 4, 5);
    const fillLight = new THREE.DirectionalLight(0x67e8f9, 1.2);
    fillLight.position.set(-3, 1, 3);
    scene.add(ambientLight, keyLight, fillLight);

    const modelOffset = new THREE.Group();
    const modelPivot = new THREE.Group();
    modelOffset.add(modelPivot);
    scene.add(modelOffset);

    let elapsedTime = 0;
    let baseOffsetY = 0;
    let modelReady = false;

    const rotation = {
      currentX: 0.12,
      currentY: -0.25,
      targetX: 0.12,
      targetY: -0.25,
    };
    const drag = {
      active: false,
      startX: 0,
      startY: 0,
      startRotationX: 0,
      startRotationY: 0,
    };

    const loader = new GLTFLoader();
    loader.load("/models/id-card.glb", (gltf) => {
      const model = gltf.scene;
      modelPivot.add(model);

      const box = new THREE.Box3().setFromObject(modelPivot);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      const maxAxis = Math.max(size.x, size.y, size.z);

      model.position.sub(center);
      modelOffset.position.x -= 2; // geser kanan, pakai minus untuk kiri
      modelOffset.position.y += 0.9; // geser atas, pakai minus untuk bawah
      modelOffset.scale.setScalar(7 / maxAxis); // ukuran model
      baseOffsetY = modelOffset.position.y;
      modelReady = true;
      modelPivot.rotation.set(rotation.currentX, rotation.currentY, 0);

      const fittedBox = new THREE.Box3().setFromObject(modelOffset);
      const verticalFov = THREE.MathUtils.degToRad(camera.fov);
      const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * camera.aspect);
      const maxVisibleX = Math.max(Math.abs(fittedBox.min.x), Math.abs(fittedBox.max.x));
      const maxVisibleY = Math.max(Math.abs(fittedBox.min.y), Math.abs(fittedBox.max.y));
      const fitHeightDistance = maxVisibleY / Math.tan(verticalFov / 2);
      const fitWidthDistance = maxVisibleX / Math.tan(horizontalFov / 2);
      const distance = Math.max(fitHeightDistance, fitWidthDistance) * 1.08;

      camera.position.set(0, 0, distance);
      camera.near = distance / 100;
      camera.far = distance * 100;
      camera.updateProjectionMatrix();
    });

    const onPointerDown = (event: PointerEvent) => {
      drag.active = true;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
      drag.startRotationX = rotation.targetX;
      drag.startRotationY = rotation.targetY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!drag.active) return;
      const deltaX = event.clientX - drag.startX;
      const deltaY = event.clientY - drag.startY;

      rotation.targetY = drag.startRotationY + deltaX * 0.008;
      rotation.targetX = THREE.MathUtils.clamp(
        drag.startRotationX + deltaY * 0.006,
        -0.65,
        0.65
      );
    };

    const onPointerUp = (event: PointerEvent) => {
      drag.active = false;
      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerUp);

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let frameId = 0;
    let lastFrameTime = window.performance.now();
    const render = () => {
      const now = window.performance.now();
      const delta = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      elapsedTime += delta;

      if (modelReady) {
        modelOffset.position.y = baseOffsetY + Math.sin(elapsedTime * 1.6) * 0.08;
      }

      if (!drag.active) {
        rotation.targetY += delta * 0.35;
        rotation.targetX = 0.12 + Math.sin(elapsedTime * 1.2) * 0.08;
      }

      rotation.currentX += (rotation.targetX - rotation.currentX) * 0.12;
      rotation.currentY += (rotation.targetY - rotation.currentY) * 0.12;
      modelPivot.rotation.set(rotation.currentX, rotation.currentY, 0);
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="3D ID card"
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
}
