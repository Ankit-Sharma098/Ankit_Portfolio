import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectDetail() {
  const [match, params] = useRoute("/projects/:slug");

  if (!match) return null;

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link href="/projects">
          <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold font-display mb-4 capitalize">
          {params.slug.replace("-", " ")}
        </h1>
        
        <p className="text-muted-foreground">
          Detailed view for project {params.slug}. (Placeholder for dynamic content)
        </p>
      </motion.div>
    </div>
  );
}
