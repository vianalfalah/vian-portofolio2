"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const FileIcon = ({ name }: { name: string }) => {
  if (name.endsWith(".json")) return <span className="text-yellow-400 mr-2 text-xs">{"{ }"}</span>;
  if (name.endsWith(".js") || name.endsWith(".jsx")) return <span className="text-yellow-300 mr-2 text-xs">JS</span>;
  if (name.endsWith(".ts") || name.endsWith(".tsx")) return <span className="text-blue-400 mr-2 text-xs">TS</span>;
  if (name.endsWith(".html")) return <span className="text-orange-500 mr-2 text-xs">{"</>"}</span>;
  if (name.endsWith(".css")) return <span className="text-blue-300 mr-2 text-xs">#</span>;
  if (name.endsWith(".git")) return <span className="text-red-400 mr-2 text-xs">git</span>;
  return null;
};

export default function TabsBar({ currentPath }: { currentPath: string }) {
  const tabs = [
    { name: "about.json", path: "/" },
    { name: "projects.js", path: "/projects" },
    { name: "experience.ts", path: "/experience" },
    { name: "contact.git", path: "/contact" },
  ];

  return (
    <div className="flex bg-tab-bg overflow-x-auto border-b border-border select-none">
      {tabs.map((tab) => (
        <Link
          key={tab.path}
          href={tab.path}
          className={cn(
            "flex items-center px-4 py-2 border-r border-border border-t-2 text-sm min-w-32",
            currentPath === tab.path
              ? "bg-tab-active-bg text-editor-fg border-t-blue-500"
              : "bg-tab-bg text-gray-500 border-t-transparent hover:bg-tab-active-bg/50"
          )}
        >
          <FileIcon name={tab.name} />
          <span className="truncate">{tab.name}</span>
          {currentPath === tab.path && (
            <div className="ml-auto pl-2 text-gray-400 hover:text-white rounded">
              <X size={14} />
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}
