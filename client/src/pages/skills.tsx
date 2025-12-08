import { motion } from "framer-motion";
import SkillRadar from "@/components/skill-radar";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"]
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "SQL", "REST APIs"]
  },
  {
    name: "Tools & Others",
    skills: ["Git", "Linux", "VS Code", "Postman", "Figma"]
  }
];

export default function Skills() {
  return (
    <div className="container mx-auto px-6 py-12 md:py-24 max-w-5xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-glow mb-6">Technical Arsenal</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I specialize in the JavaScript ecosystem, with a strong focus on building scalable web applications. 
              My skillset spans from crafting interactive frontends to robust backend systems.
            </p>
          </div>

          <div className="space-y-6">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="space-y-3"
              >
                <h3 className="text-xl font-bold text-primary">{category.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm bg-white/5 hover:bg-white/10 border-white/10">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-card/30 backdrop-blur border border-white/5 rounded-3xl p-6 shadow-2xl relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-xl -z-10" />
          <h3 className="text-center text-xl font-bold mb-6 text-muted-foreground">Skill Distribution</h3>
          <SkillRadar />
        </motion.div>
      </div>
    </div>
  );
}
