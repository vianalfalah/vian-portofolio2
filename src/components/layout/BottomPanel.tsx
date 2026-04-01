"use client";

import { useState } from "react";
import { Copy, Plus, Trash2, X } from "lucide-react";

export default function BottomPanel() {
  const [activeTab, setActiveTab] = useState("TERMINAL");

  return (
    <div className="h-[250px] shrink-0 border-t border-border bg-panel-bg flex flex-col uppercase text-[11px] font-semibold text-gray-400 select-none">
      <div className="flex px-4 pt-2 mb-2 items-center justify-between">
        <div className="flex space-x-6">
          {["TERMINAL", "OUTPUT", "DEBUG CONSOLE", "PROBLEMS"].map((tab) => (
            <span
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer pb-1 transition-colors ${
                activeTab === tab ? "text-editor-fg border-b border-editor-fg" : "hover:text-editor-fg"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
        <div className="flex space-x-4 ml-auto items-center">
          <Copy size={13} className="hover:text-editor-fg cursor-pointer" />
          <Plus size={13} className="hover:text-editor-fg cursor-pointer" />
          <Trash2 size={13} className="hover:text-editor-fg cursor-pointer" />
          <X size={13} className="hover:text-editor-fg cursor-pointer" />
        </div>
      </div>
      
      <div className="flex-1 overflow-auto px-4 py-2 font-mono normal-case tracking-normal font-normal text-sm">
        {activeTab === "TERMINAL" && (
          <div className="text-gray-300">
            <p>Microsoft Windows [Version 10.0.19045.3803]</p>
            <p>(c) Microsoft Corporation. All rights reserved.</p>
            <br />
            <p><span className="text-green-500">PS C:\Users\Alex\Portfolio&gt;</span> npm start</p>
            <p className="text-blue-400">&gt; portfolio@3.0.0 start</p>
            <p className="text-blue-400">&gt; node server.js</p>
            <p className="text-green-500">Compiled successfully! Welcome to my digital portfolio.</p>
            <p>Local: http://localhost:3000</p>
          </div>
        )}
        {activeTab !== "TERMINAL" && <p className="text-gray-500 italic">No output in {activeTab}</p>}
      </div>
    </div>
  );
}
