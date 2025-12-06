"use client";

import { useState, useRef, useEffect } from 'react';
import { getSocialIcon, POPULAR_PLATFORMS } from './SocialIcons';

interface SocialPlatformSelectProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SocialPlatformSelect({ value, onChange }: SocialPlatformSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSelect = (platform: string) => {
        onChange(platform);
        setIsOpen(false);
    };

    return (
        <div className="relative w-full sm:w-40 flex-shrink-0" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="glass-input w-full flex items-center justify-between py-2 px-3 text-sm cursor-pointer text-left"
            >
                <div className="flex items-center gap-2 overflow-hidden">
                    {value ? (
                        <>
                            <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                                {getSocialIcon(value)}
                            </div>
                            <span className="truncate">{value}</span>
                        </>
                    ) : (
                        <span className="text-gray-400">Platform</span>
                    )}
                </div>
                <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute z-50 bottom-full mb-2 w-full sm:w-64 bg-[#1a2333] border border-white/10 rounded-xl shadow-2xl max-h-72 overflow-y-auto custom-scrollbar">
                    <div className="p-2 space-y-1">
                        {POPULAR_PLATFORMS.map((platform) => (
                            <button
                                key={platform}
                                type="button"
                                onClick={() => handleSelect(platform)}
                                className={`w-full flex items-center gap-4 px-4 py-3 text-sm rounded-lg transition-colors ${value === platform
                                    ? 'bg-indigo-500/20 text-indigo-300'
                                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                                    {getSocialIcon(platform)}
                                </div>
                                <span className="font-medium">{platform}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
