"use client";

import { motion } from "framer-motion";
import { Mail, Link as LinkIcon, Download } from "lucide-react";
import Image from "next/image";

export default function AboutJsonFile() {
  const jsonData = {
    name: "Oviano Gunadi AL Falah",
    title: "Frontend Developer",
    status: "Building digital experiences",
    location: "Jakarta, Indonesia",
    skills: ["React.js", "Next.js", "TypeScript", "Redux", "Zustand", "TanStack Query", "Tailwind CSS"],
    experience: "5+ years of experience",
    contact: "0896 3629 9984",
    hobbies: ["Photography", "Technology"],
    available_for_hire: true,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="flex w-full">
      {/* Line Numbers */}
      <div className="w-[40px] shrink-0 text-right pr-4 text-gray-500 font-mono text-[13px] leading-6 select-none border-r border-transparent">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>

      {/* Editor Content */}
      <div className="flex-1 pl-4 pb-20 font-mono text-[14px] leading-6 max-w-4xl pt-1">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <motion.div variants={itemVariants} className="text-editor-fg">{"{"}</motion.div>
          {Object.entries(jsonData).map(([key, value], index) => {
            const isLast = index === Object.keys(jsonData).length - 1;
            return (
              <motion.div variants={itemVariants} key={key} className="pl-6">
                <span className="text-syntax-property">"{key}"</span>
                <span className="text-editor-fg">: </span>
                {typeof value === "string" && (
                  <>
                    <span className="text-syntax-string">"{value}"</span>
                    {!isLast && <span className="text-editor-fg">,</span>}
                  </>
                )}
                {typeof value === "boolean" && (
                  <>
                    <span className="text-syntax-boolean">{value ? "true" : "false"}</span>
                    {!isLast && <span className="text-editor-fg">,</span>}
                  </>
                )}
                {Array.isArray(value) && (
                  <>
                    <span className="text-editor-fg">{"["}</span>
                    <br />
                    <div className="pl-6 flex flex-wrap gap-1">
                      {value.map((item, i) => (
                        <span key={i}>
                          <span className="text-syntax-string">"{item}"</span>
                          {i < value.length - 1 && <span className="text-editor-fg">, </span>}
                        </span>
                      ))}
                    </div>
                    <span className="text-editor-fg">{"]"}</span>
                    {!isLast && <span className="text-editor-fg">,</span>}
                  </>
                )}
              </motion.div>
            );
          })}
          <motion.div variants={itemVariants} className="text-editor-fg">{"}"}</motion.div>
        </motion.div>

        {/* Profile Card below the JSON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-10 max-w-2xl border border-border bg-sidebar-bg rounded-lg p-6 shadow-xl flex items-center md:items-start flex-col md:flex-row gap-6 relative overflow-hidden group"
        >
          {/* Subtle gradient glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden border border-border shadow-inner">
            <Image
              src="/avatar.png"
              alt="Alex Rivera"
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col flex-1 justify-center z-10 w-full">
            <h2 className="text-2xl font-bold text-editor-fg mb-1 tracking-tight">{jsonData.name}</h2>
            <p className="text-blue-400 font-medium mb-4">{jsonData.title}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <a href="mailto:vianalfalah248@gmail.com" className="flex items-center hover:text-blue-400 transition-colors">
                <Mail size={16} className="mr-2" />
                vianalfalah248@gmail.com
              </a>
              <a 
                href="/cv/CV%20Oviano%20Gunadi%20AL.pdf" 
                download="CV Oviano Gunadi AL.pdf"
                className="flex items-center text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded-md border border-blue-500/20"
              >
                <Download size={16} className="mr-2" />
                Download CV
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
