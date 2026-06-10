import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Education() {
  return (
    <section id="education" className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Education & Certifications</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 flex items-center justify-center lg:justify-start gap-2 text-center lg:text-left">
              <GraduationCap className="text-primary" /> Academic Background
            </h3>
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6 relative">
                    <div className="absolute top-0 right-0 w-2 h-full bg-primary" />
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-xl font-bold text-foreground">Universitas Multimedia Nusantara</h4>
                      <span className="text-sm font-medium px-2 py-1 rounded bg-primary/10 text-primary">2023 – Present</span>
                    </div>
                    <div className="text-lg font-medium text-muted-foreground mb-4">Informatics • 6th Semester</div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted border border-border">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">GPA: 3.40 / 4.00</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-bold text-foreground">SMA YADIKA 5 Joglo</h4>
                      <span className="text-sm font-medium px-2 py-1 rounded bg-muted text-muted-foreground">2020 – 2023</span>
                    </div>
                    <div className="text-muted-foreground">Jakarta Barat</div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 flex items-center justify-center lg:justify-start gap-2 text-center lg:text-left">
              <Award className="text-primary" /> Certifications
            </h3>
            <div className="space-y-4">
              {[
                { title: "Introduction to Python + Python Intermediate", issuer: "SoloLearn", icon: BookOpen },
                { title: "HCIA-AI V3.5", issuer: "Huawei Certified ICT Associate", icon: Award },
                { title: "HCIA-openGauss V1.0", issuer: "Huawei Certified ICT Associate", icon: Award }
              ].map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="group hover:border-primary/50 transition-colors bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                        <cert.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{cert.title}</h4>
                        <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
