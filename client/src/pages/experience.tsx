import { motion } from "framer-motion";
import ExperienceTimeline from "@/components/experience-timeline";

export default function Experience() {
  return (
    <div className="container mx-auto px-6 py-12 md:py-24 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-glow mb-4">Experience Journey</h2>
          <p className="text-xl text-muted-foreground">
            My professional path and leadership roles.
          </p>
        </div>

        <div className="bg-card/30 backdrop-blur border border-white/5 rounded-2xl p-6 md:p-10 shadow-2xl">
          <ExperienceTimeline />
        </div>
      </motion.div>
    </div>
  );
}
