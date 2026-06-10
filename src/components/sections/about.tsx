import { motion } from "framer-motion";
import { MapPin, GraduationCap, Sparkles } from "lucide-react";
import { IdCardViewer } from "@/components/three/id-card-viewer";

export function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-10 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 flex justify-center md:justify-end"
          >
            <div className="relative h-[300px] w-full max-w-[340px] sm:h-[360px] sm:max-w-[410px]">
              <div className="absolute inset-x-8 bottom-4 h-14 rounded-full bg-primary/10 blur-3xl" />
              <IdCardViewer />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-7 flex flex-col justify-center space-y-5 text-center md:text-left"
          >
            <div className="inline-flex items-center justify-center md:justify-start gap-2 text-primary font-medium">
              <Sparkles className="w-5 h-5" />
              <span>Informatics Student</span>
            </div>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I am an Informatics student at Universitas Multimedia Nusantara (6th semester), deeply passionate about web and software development. I thrive on solving complex problems and turning ideas into robust, user-centric applications.
            </p>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Currently seeking an <strong className="text-foreground">internship opportunity</strong> to apply my skills in real-world scenarios, contribute to innovative projects, and continue growing as a software engineer.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-medium">Tangerang Kota, Banten</div>
                </div>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Education</div>
                  <div className="font-medium">Universitas Multimedia Nusantara</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
