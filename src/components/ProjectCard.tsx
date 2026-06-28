import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../types";
import { motion } from "motion/react";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-700 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] flex flex-col h-full"
    >
      <div className="aspect-[16/10] bg-black overflow-hidden relative">
        {project.thumbnailUrl ? (
          <img
            src={project.thumbnailUrl}
            alt={project.projectName}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0 opacity-20 flex items-center justify-center bg-black/50">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="1"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold text-black shadow-lg tracking-wider uppercase">
          Live
        </div>
      </div>
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-2xl font-bold mb-3 group-hover:text-white/80 transition-colors text-white">
          {project.projectName}
        </h3>
        <p className="text-white/70 leading-relaxed mb-6 flex-1">
          {project.description}
        </p>
        <div className="flex gap-2 flex-wrap items-center justify-between pt-6 border-t border-white/10 mt-auto">
          <div className="flex gap-2 flex-wrap">
            {project.techTags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
          <a
            href={project.websiteUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-white/80 transition-colors shrink-0 group/link"
          >
            Visit{" "}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
