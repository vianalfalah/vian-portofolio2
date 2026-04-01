"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";

export default function ProjectsJsFile() {
  const projects = [
    {
      name: "DSS AHU",
      description: "Web dashboard displaying verification workflows involving verifiers, conceptors, and directors. Built with data visualization and API integration for legal data records.",
      tech: ["React", "Data Visualization", "API Integration", "Dashboards"],
      github: null,
      live: null
    },
    {
      name: "Siloam IPD",
      description: "Internal hospital management interface supporting inpatient processes, master data management, and operational workflow.",
      tech: ["React", "Material UI", "REST API"],
      github: null,
      live: null
    },
    {
      name: "QOIN Operational Dashboards",
      description: "Suite of internal admin and operational web applications to monitor business activities and transaction histories.",
      tech: ["Next.js", "TanStack Query", "Redux", "Tailwind CSS"],
      github: null,
      live: null
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex w-full">
      <div className="w-[40px] shrink-0 text-right pr-4 text-gray-500 font-mono text-[13px] leading-6 select-none border-r border-transparent">
        {Array.from({ length: 30 }).map((_, i) => <div key={i}>{i + 1}</div>)}
      </div>

      <div className="flex-1 pl-4 pb-20 font-mono text-[14px] leading-6 max-w-5xl pt-1">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="text-syntax-keyword">const <span className="text-syntax-entity">projects</span> <span className="text-editor-fg">=</span> <span className="text-editor-fg">{"["}</span></motion.div>
          
          <div className="pl-6 mt-4 gap-6 grid grid-cols-1 lg:grid-cols-2 lg:pr-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative group border border-border bg-sidebar-bg/50 rounded-lg p-5 overflow-hidden transition-all hover:bg-sidebar-bg hover:shadow-lg"
              >
                <div className="absolute inset-x-0 -top-px h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <h3 className="text-lg font-bold text-blue-400 mb-2">{project.name}</h3>
                <p className="text-editor-fg text-sm mb-4 leading-relaxed line-clamp-2">
                  <span className="text-gray-500">{"//"} </span>{project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 border border-border text-xs text-syntax-string">
                      "{t}"
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4 items-center mt-auto border-t border-border pt-4 text-sm text-gray-400">
                  {project.github && (
                    <a href={project.github} className="flex items-center hover:text-white transition-colors">
                      <Code2 size={16} className="mr-2" /> Code
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} className="flex items-center hover:text-white transition-colors">
                      <ExternalLink size={16} className="mr-2" /> Live
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div variants={itemVariants} className="mt-4 text-editor-fg">{"];"}</motion.div>
          <motion.div variants={itemVariants} className="mt-4"><span className="text-syntax-keyword">export default</span> <span className="text-syntax-entity">projects</span>;</motion.div>
        </motion.div>
      </div>
    </div>
  );
}
