"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";

import Header from "@/components/Header";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => setIsCollapsed(!isCollapsed);

    return (
        <>
            <Header />
            <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />
            <main
                className={`flex-1 flex flex-col transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-20 lg:ml-64'
                    }`}
            >
                {/* Spacer for fixed header */}
                <div className="h-32 w-full flex-shrink-0"></div>
                <div className="flex-1 p-6 lg:p-10">
                    {children}
                </div>
            </main>
        </>
    );
}
