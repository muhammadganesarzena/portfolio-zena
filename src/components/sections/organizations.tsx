import { motion } from "framer-motion";
import { Users, Shield, Tent } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const organizations = [
  {
    name: "Starlight 2025",
    institution: "UMN",
    role: "Ensurer / Security Division Member",
    period: "2025",
    icon: Shield,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10"
  },
  {
    name: "Serah Tahunan UKM",
    institution: "UMN",
    role: "Accommodation Division Member",
    period: "2024–2025",
    icon: Tent,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10"
  }
];

export function Organizations() {
  return (
    <section id="organizations" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Organizations & Leadership</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {organizations.map((org, index) => (
            <motion.div
              key={org.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="h-full overflow-hidden hover:border-primary/30 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${org.bgColor} ${org.color}`}>
                      <org.icon className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-medium px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                      {org.period}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{org.name}</h3>
                  <div className="text-primary font-medium mb-3">{org.institution}</div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{org.role}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
