"use client";

import { Files, Search, GitBranch, Bug as Debug, Box, Settings, UserCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ActivityBar({ toggleSidebar, isSidebarOpen }: { toggleSidebar: () => void, isSidebarOpen: boolean }) {
  const pathname = usePathname();

  return (
    <div className="w-[50px] shrink-0 bg-activity-bg flex flex-col justify-between items-center py-2 h-full z-10 text-gray-400">
      <div className="flex flex-col items-center space-y-4">
        <button 
          onClick={toggleSidebar}
          className={`relative p-2 rounded cursor-pointer transition-colors ${isSidebarOpen ? "text-editor-fg" : "hover:text-editor-fg"}`}
        >
          <div className={`absolute top-0 left-[-16px] w-[2px] h-full bg-blue-500 transition-all ${isSidebarOpen ? "opacity-100" : "opacity-0"}`} />
          <Files size={24} strokeWidth={1.5} />
        </button>
        <button className="p-2 cursor-pointer hover:text-editor-fg transition-colors">
          <Search size={22} strokeWidth={1.5} />
        </button>
        <button className="p-2 cursor-pointer hover:text-editor-fg transition-colors">
          <GitBranch size={22} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex flex-col items-center space-y-4 pb-4">
        <button className="p-2 cursor-pointer hover:text-editor-fg transition-colors">
          <UserCircle size={22} strokeWidth={1.5} />
        </button>
        <button className="p-2 cursor-pointer hover:text-editor-fg transition-colors">
          <Settings size={22} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
