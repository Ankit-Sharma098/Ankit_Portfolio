import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "E-Cell Team Lead",
    company: "Arcade Business College",
    date: "2023 - Present",
    description: "Leading a team of student entrepreneurs, organizing workshops, and managing events to foster startup culture.",
    tech: ["Leadership", "Management", "Event Planning"]
  },
  {
    id: 2,
    role: "Full Stack Developer Intern",
    company: "Tech Solutions (Mock)",
    date: "Summer 2023",
    description: "Developed and maintained web applications using the MERN stack. Collaborated with senior developers to implement new features.",
    tech: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 3,
    role: "Freelance Web Developer",
    company: "Self-Employed",
    date: "2022 - 2023",
    description: "Built responsive websites for local businesses. Optimized site performance and SEO rankings.",
    tech: ["HTML/CSS", "JavaScript", "WordPress"]
  }
];

export default function ExperienceTimeline() {
  return (
    <div className="relative border-l-2 border-primary/30 ml-3 md:ml-6 space-y-12 py-8">
      {experiences.map((exp, index) => (
        <motion.div
          key={exp.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 }}
          className="relative pl-8 md:pl-12"
        >
          {/* Timeline Dot */}
          <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(255,0,255,0.5)]" />
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
            <div className="flex items-center text-sm text-primary/80 font-mono mt-1 sm:mt-0">
              <Calendar className="w-4 h-4 mr-2" />
              {exp.date}
            </div>
          </div>
          
          <div className="flex items-center text-muted-foreground mb-4">
            <Briefcase className="w-4 h-4 mr-2" />
            {exp.company}
          </div>
          
          <p className="text-muted-foreground leading-relaxed mb-4">
            {exp.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
