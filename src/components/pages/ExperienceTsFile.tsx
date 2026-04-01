"use client";

import { motion } from "framer-motion";

export default function ExperienceTsFile() {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "PT QOIN DIGITAL INDONESIA",
      duration: "Jan 2021 - Mar 2026",
      description: "Developed internal admin operational web applications and client-facing dashboards. Built data-driven charts, integrated REST APIs, and managed both server and global state efficiently.",
      stack: ["React", "Next.js", "TypeScript", "TanStack Query", "Redux", "Zustand", "Tailwind CSS"],
    },
    {
      role: "Bootcamp Fullstack Web Developer",
      company: "Bootcamp Dumbways.ID",
      duration: "2020 - 2021",
      description: "Developed fullstack web applications using the JavaScript ecosystem and REST API integration. Converted web apps into mobile apps using React Native.",
      stack: ["React", "Node.js", "Express", "Sequelize", "React Native"],
    },
    {
      role: "Bachelor of Informatics Engineering",
      company: "Universitas Indraprasta PGRI (UNINDRA)",
      duration: "2018 - 2022",
      description: "Completed degree in Informatics Engineering, building a strong foundation in software engineering principles, algorithms, and application development.",
      stack: ["Computer Science", "Software Engineering", "Algorithms"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex w-full">
      <div className="w-[40px] shrink-0 text-right pr-4 text-gray-500 font-mono text-[13px] leading-6 select-none border-r border-transparent">
        {Array.from({ length: 35 }).map((_, i) => <div key={i}>{i + 1}</div>)}
      </div>

      <div className="flex-1 pl-4 pb-20 font-mono text-[14px] leading-6 max-w-4xl pt-1">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="text-syntax-comment italic">{"/**"}</motion.div>
          <motion.div variants={itemVariants} className="text-syntax-comment italic"> * Defines professional experience history</motion.div>
          <motion.div variants={itemVariants} className="text-syntax-comment italic"> * @type {"{Array<Experience>}"}</motion.div>
          <motion.div variants={itemVariants} className="text-syntax-comment italic"> {"*/"}</motion.div>
          
          <motion.div variants={itemVariants} className="mt-2 text-syntax-keyword">const <span className="text-syntax-entity">experience</span><span className="text-editor-fg">: </span><span className="text-syntax-entity">Experience</span>[] <span className="text-editor-fg">=</span> <span className="text-editor-fg">{"["}</span></motion.div>

          <div className="pl-6 border-l border-white/10 ml-1.5 mt-2 space-y-6">
            {experiences.map((exp, idx) => (
              <motion.div key={idx} variants={itemVariants} className="relative group">
                <div className="flex text-editor-fg">
                  <span className="text-syntax-keyword">{"{"}</span>
                </div>
                
                <div className="pl-6">
                  <div><span className="text-syntax-property">role</span><span className="text-editor-fg">: </span><span className="text-syntax-string">"{exp.role}"</span><span className="text-editor-fg">,</span></div>
                  <div><span className="text-syntax-property">company</span><span className="text-editor-fg">: </span><span className="text-syntax-string">"{exp.company}"</span><span className="text-editor-fg">,</span></div>
                  <div><span className="text-syntax-property">duration</span><span className="text-editor-fg">: </span><span className="text-syntax-string">"{exp.duration}"</span><span className="text-editor-fg">,</span></div>
                  
                  <div className="mt-1 text-gray-500 italic max-w-2xl text-xs sm:text-[13px] leading-relaxed">
                    {"// "} {exp.description}
                  </div>
                  
                  <div className="flex mt-2 mb-1">
                    <span className="text-syntax-property">stack</span><span className="text-editor-fg">: </span>
                    <span className="text-editor-fg pl-1">{"["}</span>
                    <div className="flex flex-wrap pl-1">
                      {exp.stack.map((t, i) => (
                        <span key={i}>
                          <span className="text-syntax-string">"{t}"</span>{i < exp.stack.length - 1 && <span className="text-editor-fg mr-1">,</span>}
                        </span>
                      ))}
                    </div>
                    <span className="text-editor-fg">{"]"}</span>
                  </div>
                </div>

                <div className="flex text-editor-fg">
                  <span className="text-syntax-keyword">{"}"}</span>{idx < experiences.length - 1 && <span className="text-editor-fg">,</span>}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="mt-2 text-editor-fg">{"];"}</motion.div>
          <motion.div variants={itemVariants} className="mt-4"><span className="text-syntax-keyword">export default</span> <span className="text-syntax-entity">experience</span>;</motion.div>

        </motion.div>
      </div>
    </div>
  );
}
