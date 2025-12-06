import Link from 'next/link';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-grow container mx-auto px-6 pb-8">
                {children}
            </main>
            <footer className="p-6 text-center text-gray-500 text-sm border-t border-white/5">
                <p>&copy; {new Date().getFullYear()} Friends.io - Built with Next.js & Tailwind CSS</p>
            </footer>
        </div>
    );
}
