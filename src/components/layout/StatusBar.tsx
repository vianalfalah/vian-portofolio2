"use client";

import { GitBranch, RefreshCw, XCircle, AlertTriangle, Bell, CheckCheck } from "lucide-react";

export default function StatusBar() {
  return (
    <div className="h-[22px] bg-blue-600 text-white flex items-center px-3 justify-between text-xs cursor-pointer select-none">
      <div className="flex space-x-4 items-center h-full">
        <div className="flex items-center hover:bg-white/20 px-1 rounded h-full">
          <GitBranch size={13} className="mr-1" />
          <span>main*</span>
        </div>
        <div className="flex items-center hover:bg-white/20 px-1 rounded h-full">
          <RefreshCw size={13} />
        </div>
        <div className="flex items-center hover:bg-white/20 px-1 rounded h-full space-x-1">
          <XCircle size={13} /> <span>0</span>
          <AlertTriangle size={13} /> <span>0</span>
        </div>
      </div>
      
      <div className="flex space-x-4 items-center h-full">
        <span className="hover:bg-white/20 px-1 rounded h-full hidden md:flex items-center">Ln 12, Col 42</span>
        <span className="hover:bg-white/20 px-1 rounded h-full hidden md:flex items-center">Spaces: 4</span>
        <span className="hover:bg-white/20 px-1 rounded h-full hidden md:flex items-center">UTF-8</span>
        <span className="hover:bg-white/20 px-1 rounded h-full hidden sm:flex items-center">CRLF</span>
        <span className="hover:bg-white/20 px-1 rounded h-full">{"{ }"} JSON</span>
        <div className="flex items-center hover:bg-white/20 px-1 rounded h-full">
          <CheckCheck size={13} className="mr-1" />
          <span>Go Live</span>
        </div>
        <div className="flex items-center hover:bg-white/20 px-1 rounded h-full">
          <CheckCheck size={13} className="mr-1" />
          <span>Prettier</span>
        </div>
        <Bell size={13} className="hover:bg-white/20 rounded ml-2" />
      </div>
    </div>
  );
}
