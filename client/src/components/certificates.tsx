import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Award } from "lucide-react";

const certificates = [
  {
    title: "Ethical Hacking",
    issuer: "Certified Authority",
    date: "2024",
    icon: ShieldCheck,
    color: "text-green-500"
  },
  {
    title: "Oracle AI Foundation",
    issuer: "Oracle",
    date: "2024",
    icon: Award,
    color: "text-blue-500"
  }
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 bg-secondary/30">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardContent className="p-6 flex items-center gap-6">
                  <div className={`p-4 rounded-full bg-background border shadow-sm ${cert.color}`}>
                    <cert.icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{cert.title}</h3>
                    <p className="text-muted-foreground">{cert.issuer}</p>
                    <p className="text-xs text-muted-foreground mt-1">{cert.date}</p>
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
