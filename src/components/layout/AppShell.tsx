"use client";

import React, { useState } from "react";
import TitleBar from "./TitleBar";
import ActivityBar from "./ActivityBar";
import Sidebar from "./Sidebar";
import TabsBar from "./TabsBar";
import BottomPanel from "./BottomPanel";
import StatusBar from "./StatusBar";
import { usePathname } from "next/navigation";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen w-screen bg-activity-bg text-editor-fg overflow-hidden font-mono text-[13px]">
      <TitleBar />
      <div className="flex flex-1 overflow-hidden">
        <ActivityBar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} isSidebarOpen={sidebarOpen} />
        {sidebarOpen && <Sidebar currentPath={pathname} />}
        <div className="flex-1 flex flex-col bg-editor-bg border-l border-border relative overflow-hidden">
          <TabsBar currentPath={pathname} />
          <div className="flex-1 overflow-auto bg-editor-bg flex flex-col relative">
             {/* The breadcrumbs can go here if needed, or inside the page. */}
             <div className="flex-1 overflow-auto relative p-4">
               {children}
             </div>
             <BottomPanel />
          </div>
        </div>
      </div>
      <StatusBar />
    </div>
  );
}
