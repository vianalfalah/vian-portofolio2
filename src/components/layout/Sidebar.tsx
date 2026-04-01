"use client";

import { ChevronDown, ChevronRight, FileJson, FileCode2, FileType2, Search as SearchIcon, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const FileIcon = ({ name }: { name: string }) => {
  if (name.endsWith(".json")) return <FileJson size={14} className="text-yellow-400 mr-2" />;
  if (name.endsWith(".js") || name.endsWith(".jsx")) return <FileCode2 size={14} className="text-yellow-300 mr-2" />;
  if (name.endsWith(".ts") || name.endsWith(".tsx")) return <FileType2 size={14} className="text-blue-400 mr-2" />;
  if (name.endsWith(".html")) return <FileCode2 size={14} className="text-orange-500 mr-2" />;
  if (name.endsWith(".css")) return <FileType2 size={14} className="text-blue-300 mr-2" />;
  if (name.endsWith(".git")) return <FileType2 size={14} className="text-red-400 mr-2" />;
  return <FileCode2 size={14} className="text-gray-400 mr-2" />;
};

export default function Sidebar({ currentPath }: { currentPath: string }) {
  const [srcOpen, setSrcOpen] = useState(true);

  const files = [
    { name: "about.json", path: "/" },
    { name: "projects.js", path: "/projects" },
    { name: "experience.ts", path: "/experience" },
    { name: "contact.git", path: "/contact" },
    { name: "index.html", path: "/index-html" },
    { name: "global.css", path: "/global-css" },
  ];

  return (
    <div className="w-[250px] shrink-0 bg-sidebar-bg border-r border-border flex flex-col uppercase text-[11px] font-semibold text-gray-400 tracking-wide select-none">
      <div className="flex items-center justify-between px-4 py-2 hover:bg-white/5 cursor-pointer">
        <span>Explorer</span>
        <MoreHorizontal size={14} />
      </div>

      <div className="flex flex-col mt-2">
        <div className="flex items-center px-2 py-1 hover:bg-white/5 cursor-pointer" onClick={() => setSrcOpen(!srcOpen)}>
          {srcOpen ? <ChevronDown size={14} className="mr-1" /> : <ChevronRight size={14} className="mr-1" />}
          <span>PORTFOLIO</span>
        </div>

        {srcOpen && (
          <div className="flex flex-col normal-case text-sm font-normal text-editor-fg tracking-normal">
            <div className="flex items-center px-4 py-1 hover:bg-white/5 cursor-pointer">
              <ChevronDown size={14} className="mr-1" />
              <span className="text-blue-400">src</span>
            </div>

            <div className="flex flex-col">
              {files.map((file) => (
                <Link
                  key={file.path}
                  href={file.path}
                  className={cn(
                    "flex items-center pl-8 py-1 cursor-pointer transition-colors border-l-2",
                    currentPath === file.path ? "bg-white/10 text-white border-blue-500" : "hover:bg-white/5 text-gray-400 border-transparent hover:text-gray-200"
                  )}
                >
                  <FileIcon name={file.name} />
                  {file.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
