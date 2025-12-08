import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroBg from "@assets/generated_images/dark_abstract_tech_background_with_geometric_shapes_and_blue_neon_accents.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      <div className="container px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
            Available for Hire
          </span>
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight mb-6">
            Hi, I'm <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Ankit Sharma</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8 font-light">
            BCA Student & Developer crafting modern web experiences with code and creativity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="rounded-full px-8" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          <div className="flex gap-6 justify-center text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors transform hover:scale-110 duration-200">
              <Github size={24} />
            </a>
            <a href="#" className="hover:text-primary transition-colors transform hover:scale-110 duration-200">
              <Linkedin size={24} />
            </a>
            <a href="mailto:ankit@example.com" className="hover:text-primary transition-colors transform hover:scale-110 duration-200">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="text-muted-foreground" />
      </motion.div>
    </section>
  );
}
