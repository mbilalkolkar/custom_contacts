"use client";

import { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(true); // Start collapsed
    const sidebarRef = useRef<HTMLDivElement>(null);

    const openSidebar = () => setIsCollapsed(false);
    const closeSidebar = () => setIsCollapsed(true);
    const toggleSidebar = () => setIsCollapsed(!isCollapsed);

    // Close sidebar when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
                closeSidebar();
            }
        }

        if (!isCollapsed) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isCollapsed]);

    return (
        <>
            <Header />
            <div
                ref={sidebarRef}
                onMouseEnter={openSidebar}
            >
                <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />
            </div>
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
