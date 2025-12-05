import Link from 'next/link';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <nav className="glass-panel m-6 p-5 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-2xl" style={{ backgroundColor: 'rgba(15, 22, 41, 0.85)' }}>
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-xl">F</span>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Friends.io
                    </span>
                </Link>
                <div>
                    <Link href="/add" className="glass-button inline-flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Friend
                    </Link>
                </div>
            </nav>
            {/* Spacer to account for fixed navbar */}
            <div className="h-24"></div>
            <main className="flex-grow container mx-auto px-6 pb-8">
                {children}
            </main>
            <footer className="p-6 text-center text-gray-500 text-sm border-t border-white/5">
                <p>&copy; {new Date().getFullYear()} Friends.io - Built with Next.js & Tailwind CSS</p>
            </footer>
        </div>
    );
}
