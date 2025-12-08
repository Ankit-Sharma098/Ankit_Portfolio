import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, MapPin } from "lucide-react";
import { useState } from "react";

export default function About() {
  const [imageError, setImageError] = useState(false);
  return (
    <div className="container mx-auto px-6 py-12 md:py-24 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-16"
      >
        {/* Bio Section */}
        <section className="text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-glow">About Me</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full md:mx-0 mx-auto" />
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I am a passionate <span className="text-primary font-medium">BCA student</span> at <span className="text-foreground font-medium">Arcade Business College</span>.
              My journey involves exploring the depths of software development and ethical hacking.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm <span className="text-secondary font-mono">21</span> years old and currently serving as the E-Cell team lead.
              I specialize in the MERN stack and TypeScript, always looking for opportunities to build impactful solutions.
            </p>

            <div className="flex items-center gap-2 text-muted-foreground justify-center md:justify-start">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Patna, India</span>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-20 blur-xl animate-pulse" />
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm">
              {!imageError ? (
                <img 
                  src="/assets/profile-photo.jpg" 
                  alt="Ankit Sharma" 
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                  onLoad={() => setImageError(false)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground/50">
                  <span>Profile Image</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Education & Certs */}
        <section className="grid md:grid-cols-2 gap-8">
          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <GraduationCap size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display">Education</h3>
                  <p className="text-muted-foreground">Academic Background</p>
                </div>
              </div>
              
              <div className="space-y-6 border-l-2 border-white/10 ml-3 pl-8 relative">
                <div className="relative">
                  <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary" />
                  <h4 className="text-lg font-bold">Bachelor of Computer Applications</h4>
                  <p className="text-primary">Arcade Business College</p>
                  <p className="text-sm text-muted-foreground mt-1">2023 - Present</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-background border-2 border-muted" />
                  <h4 className="text-lg font-bold">High School</h4>
                  <p className="text-muted-foreground">Science Stream</p>
                  <p className="text-sm text-muted-foreground mt-1">Completed 2023</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-border/50">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                  <Award size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display">Certifications</h3>
                  <p className="text-muted-foreground">Professional Achievements</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between group hover:border-primary/50 transition-colors">
                  <div>
                    <h4 className="font-bold group-hover:text-primary transition-colors">Ethical Hacking</h4>
                    <p className="text-sm text-muted-foreground">Certified Authority</p>
                  </div>
                  <Badge variant="secondary">2024</Badge>
                </div>

                <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between group hover:border-secondary/50 transition-colors">
                  <div>
                    <h4 className="font-bold group-hover:text-secondary transition-colors">Oracle AI Foundation</h4>
                    <p className="text-sm text-muted-foreground">Oracle</p>
                  </div>
                  <Badge variant="secondary">2024</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </motion.div>
    </div>
  );
}
