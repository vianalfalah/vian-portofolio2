"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, Minus, Square, X } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function TitleBar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="h-[30px] flex-shrink-0 bg-titlebar-bg border-b border-border flex items-center px-2 select-none z-10 text-[13px] text-gray-400">
      {/* Icon */}
      <div className="w-5 h-5 mr-3 flex items-center justify-center opacity-70">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-500">
          <path d="M11.666 4.962 16.143 1.95a.75.75 0 0 1 .917.1Z" />
          <path fillRule="evenodd" d="m8.193 6.014-4.8 3.235A.75.75 0 0 0 3 9.873v4.253a.75.75 0 0 0 .393.626l4.8 3.235 9.614-6.47L8.193 6.015ZM6.591 16.51l-2.09-1.408v-1.996l3.528 2.378-1.439 1.026Zm-.391-9.948-1.071 1.05v-1.996l2.51-1.692-1.44 2.638Z" clipRule="evenodd" />
        </svg>

      </div>
      
      {/* Menu Options */}
      <div className="flex space-x-4 hidden md:flex hover:text-gray-200">
        <span className="hover:bg-gray-700/50 px-2 py-0.5 rounded cursor-default">File</span>
        <span className="hover:bg-gray-700/50 px-2 py-0.5 rounded cursor-default">Edit</span>
        <span className="hover:bg-gray-700/50 px-2 py-0.5 rounded cursor-default">Selection</span>
        <span className="hover:bg-gray-700/50 px-2 py-0.5 rounded cursor-default">View</span>
        <span className="hover:bg-gray-700/50 px-2 py-0.5 rounded cursor-default">Go</span>
        <span className="hover:bg-gray-700/50 px-2 py-0.5 rounded cursor-default">Run</span>
      </div>
      
      {/* Title */}
      <div className="flex-1 flex justify-center text-center opacity-80 pointer-events-none absolute w-full left-0">
        portfolio-v3 — about.json
      </div>

      {/* Right Controls */}
      <div className="ml-auto flex items-center">
        <button 
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="mr-4 hover:bg-gray-700/50 p-1 rounded text-editor-fg"
          title="Toggle Theme"
        >
          {mounted ? (theme === "dark" ? <Sun size={14} /> : <Moon size={14} />) : <div className="w-[14px] h-[14px]" />}
        </button>
        <div className="flex space-x-1">
          <div className="w-8 h-8 flex items-center justify-center hover:bg-gray-700/50 transition-colors"><Minus size={14} /></div>
          <div className="w-8 h-8 flex items-center justify-center hover:bg-gray-700/50 transition-colors"><Square size={12} /></div>
          <div className="w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"><X size={14} /></div>
        </div>
      </div>
    </div>
  );
}
