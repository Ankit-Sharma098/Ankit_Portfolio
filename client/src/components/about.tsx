import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Code2, User } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container px-6 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I am a passionate <span className="text-primary font-medium">BCA student</span> at <span className="text-foreground font-medium">Arcade Business College</span>, currently exploring the depths of software development and ethical hacking.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With a strong foundation in modern web technologies, I love building applications that solve real-world problems. I am <span id="age-placeholder">20</span> years old and constantly learning new skills to stay ahead in the tech landscape.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-background rounded-lg border text-center hover:border-primary/50 transition-colors">
                  <h3 className="text-2xl font-bold text-primary mb-1">3+</h3>
                  <p className="text-sm text-muted-foreground">Years Coding</p>
                </div>
                <div className="p-4 bg-background rounded-lg border text-center hover:border-primary/50 transition-colors">
                  <h3 className="text-2xl font-bold text-primary mb-1">10+</h3>
                  <p className="text-sm text-muted-foreground">Projects Built</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <Card className="bg-background/50 backdrop-blur border-none shadow-lg">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Education</h3>
                    <p className="text-sm text-muted-foreground">Bachelor of Computer Applications</p>
                    <p className="text-xs text-primary mt-1">Arcade Business College</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background/50 backdrop-blur border-none shadow-lg">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Skills</h3>
                    <p className="text-sm text-muted-foreground">React, Node.js, Python, SQL, Git</p>
                    <p className="text-xs text-primary mt-1">Full Stack Development</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background/50 backdrop-blur border-none shadow-lg">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Interests</h3>
                    <p className="text-sm text-muted-foreground">Ethical Hacking, AI, Web3</p>
                    <p className="text-xs text-primary mt-1">Continuous Learner</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
