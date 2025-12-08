import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  slug: string;
  links: {
    demo: string;
    github: string;
  };
  index: number;
}

export default function ProjectCard({ title, description, tags, slug, links, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col overflow-hidden group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur-sm border-border">
        <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
           <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white/10 group-hover:scale-110 transition-transform duration-500">
             {title.substring(0, 2)}
           </div>
           <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
        </div>
        
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center justify-between">
            {title}
            <Link href={`/projects/${slug}`}>
              <a className="opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={20} />
              </a>
            </Link>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-grow space-y-4">
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {description}
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs font-normal border-primary/20 text-primary/80">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter className="grid grid-cols-2 gap-3 pt-4">
          <Button variant="outline" size="sm" className="w-full text-xs" asChild>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-3.5 w-3.5" /> Code
            </a>
          </Button>
          <Button size="sm" className="w-full text-xs" asChild>
            <a href={links.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-3.5 w-3.5" /> Demo
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
