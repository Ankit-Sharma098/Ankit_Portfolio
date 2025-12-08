import { motion } from "framer-motion";
import ProjectCard from "@/components/project-card";

const projects = [
  {
    title: "Baker Shop — Cake Shop Management",
    description: "A complete management system for a bakery, handling inventory, orders, and customer data. Built with VB and Oracle 10g as a team lead project.",
    tags: ["VB", "Oracle 10g", "Management System"],
    slug: "baker-shop",
    links: { demo: "#", github: "#" }
  },
  {
    title: "Calculator",
    description: "A fully responsive, aesthetically pleasing calculator built with pure JavaScript. Features history tracking and advanced mathematical operations.",
    tags: ["JavaScript", "CSS3", "HTML5"],
    slug: "calculator",
    links: { demo: "#", github: "#" }
  },
  {
    title: "Chatbot Prototype",
    description: "An intelligent conversational agent built with Node.js and Express. Capable of handling basic customer queries and routing complex issues.",
    tags: ["Node.js", "Express", "AI"],
    slug: "chatbot",
    links: { demo: "#", github: "#" }
  },
  {
    title: "DSA Practice Portal",
    description: "A platform for practicing Data Structures and Algorithms problems. Features syntax highlighting, test cases, and progress tracking using Java.",
    tags: ["Java", "Algorithms", "Education"],
    slug: "dsa-portal",
    links: { demo: "#", github: "#" }
  }
];

export default function Projects() {
  return (
    <div className="container mx-auto px-6 py-12 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display text-glow mb-6">Selected Works</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A collection of projects demonstrating my skills in full-stack development, algorithms, and system design.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} index={index} />
        ))}
      </div>
    </div>
  );
}
