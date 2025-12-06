"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
    isCollapsed: boolean;
    toggleSidebar: () => void;
}

export default function Sidebar({ isCollapsed, toggleSidebar }: SidebarProps) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <aside
            className={`fixed left-0 top-28 h-[calc(100vh-7rem)] glass-panel border-r border-white/10 flex flex-col z-40 rounded-none transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'
                }`}
        >
            <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} gap-3`}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                        F
                    </div>
                    {!isCollapsed && <span className="text-xl font-bold text-white whitespace-nowrap">Friends</span>}
                </div>

                {!isCollapsed && (
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                        </svg>
                    </button>
                )}
            </div>

            {isCollapsed && (
                <div className="flex justify-center mb-4">
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            )}

            <nav className="flex-1 px-4 py-2 space-y-2">
                <Link
                    href="/"
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive('/')
                        ? 'bg-indigo-500/20 text-indigo-300'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        } ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? "Friends" : ""}
                >
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    {!isCollapsed && <span className="font-medium whitespace-nowrap">Friends</span>}
                </Link>

                <Link
                    href="/tags"
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive('/tags')
                        ? 'bg-pink-500/20 text-pink-300'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        } ${isCollapsed ? 'justify-center' : ''}`}
                    title={isCollapsed ? "Tags" : ""}
                >
                    <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    {!isCollapsed && <span className="font-medium whitespace-nowrap">Tags</span>}
                </Link>
            </nav>

            <div className="p-4 border-t border-white/5">
                <div className={`flex items-center gap-3 p-2 rounded-xl bg-white/5 ${isCollapsed ? 'justify-center' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex-shrink-0"></div>
                    {!isCollapsed && (
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">User</p>
                            <p className="text-xs text-gray-400 truncate">Admin</p>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
