"use client";

import { motion } from "framer-motion";
import { Upload } from "lucide-react";

export default function ContactGitFile() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <div className="flex w-full">
      <div className="w-[40px] shrink-0 text-right pr-4 text-gray-500 font-mono text-[13px] leading-6 select-none border-r border-transparent">
        {Array.from({ length: 30 }).map((_, i) => <div key={i}>{i + 1}</div>)}
      </div>

      <div className="flex-1 pl-4 pb-20 font-mono text-[14px] leading-6 max-w-4xl pt-1">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-2xl">
          <motion.h1 variants={itemVariants} className="text-3xl font-bold text-editor-fg mb-4">contact.git</motion.h1>
          <motion.div variants={itemVariants} className="text-gray-500 mb-8 italic text-sm">
            {"// Initializing contact session..."}<br />
            {"// Fill in your details and message to initiate communication."}
          </motion.div>

          {/* Form */}
          <div className="space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center text-editor-fg whitespace-nowrap">
                <span className="text-syntax-keyword">let</span>
                <span className="text-syntax-entity ml-2">senderName</span>
                <span className="text-editor-fg ml-2">=</span>
              </div>
              <input
                type="text"
                placeholder='"Your full name"'
                className="flex-1 bg-transparent border border-border rounded px-3 py-1.5 text-syntax-string focus:outline-none focus:border-blue-500 transition-colors w-full"
              />
              <span className="text-editor-fg hidden md:block">;</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center text-editor-fg whitespace-nowrap">
                <span className="text-syntax-keyword">let</span>
                <span className="text-syntax-entity ml-2">senderEmail</span>
                <span className="text-editor-fg ml-2">=</span>
              </div>
              <input
                type="email"
                placeholder='"email@example.com"'
                className="flex-1 bg-transparent border border-border rounded px-3 py-1.5 text-syntax-string focus:outline-none focus:border-blue-500 transition-colors w-full"
              />
              <span className="text-editor-fg hidden md:block">;</span>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center text-editor-fg whitespace-nowrap">
                <span className="text-syntax-keyword">const</span>
                <span className="text-syntax-entity ml-2">subject</span>
                <span className="text-editor-fg ml-2">=</span>
              </div>
              <select className="flex-1 bg-transparent border border-border rounded px-3 py-1.5 text-syntax-string focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer w-full">
                <option value="inquiry">"General Inquiry"</option>
                <option value="freelance">"Freelance Project"</option>
                <option value="hiring">"Job Opportunity"</option>
              </select>
              <span className="text-editor-fg hidden md:block">;</span>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-6">
              <div className="flex items-center text-editor-fg mb-4">
                <span className="text-syntax-keyword">function</span>
                <span className="text-syntax-entity text-yellow-300 ml-2">writeMessage</span>
                <span className="text-editor-fg">() {"{"}</span>
              </div>
              
              <div className="pl-6 border-l border-border ml-1.5 relative">
                <div className="text-gray-500 mb-2 italic text-sm">{"// Type your message below"}</div>
                <textarea
                  rows={6}
                  placeholder="Start typing your message here..."
                  className="w-full bg-transparent border border-border rounded p-3 text-editor-fg focus:outline-none focus:border-blue-500 transition-colors resize-none mb-1"
                />
              </div>
              
              <div className="text-editor-fg mt-2">{"}"}</div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8">
              <button className="flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-md font-sans text-sm font-semibold transition-all w-full md:w-auto relative group">
                <Upload size={16} className="mr-2" />
                Commit & Push
                
                <span className="absolute -top-2 -right-2 bg-red-500 text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold shadow opacity-0 group-hover:opacity-100 transition-opacity">
                  1
                </span>
              </button>
              
              <div className="text-gray-500 mt-4 italic text-sm">
                {"// This action will dispatch an encrypted payload to our servers."}
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
