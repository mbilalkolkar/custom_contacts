"use client";

import Link from 'next/link';

interface Social {
    id: number;
    platform: string;
    url: string;
}

interface Friend {
    id: number;
    name: string;
    bio: string | null;
    imagePath: string | null;
    socials: Social[];
    tags?: { id: number; name: string; color: string }[];
}

import {
    TwitterIcon, InstagramIcon, LinkedInIcon, FacebookIcon, GitHubIcon,
    YouTubeIcon, TikTokIcon, SpotifyIcon, DiscordIcon, TwitchIcon,
    RedditIcon, WhatsAppIcon, TelegramIcon, SnapchatIcon, getSocialIcon
} from './SocialIcons';

export default function FriendCard({ friend }: { friend: Friend }) {
    return (
        <div className="glass-panel p-8 flex flex-col items-center text-center hover:scale-[1.02] transition-all duration-300 group relative h-full">
            {/* Clickable area to view details */}
            <Link href={`/friend/${friend.id}`} className="absolute inset-0 z-0" />

            {/* Edit Button - Top Right (Always visible but subtle) */}
            <div className="absolute top-4 right-4 z-20">
                <Link
                    href={`/edit/${friend.id}`}
                    className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-gray-400 hover:text-white transition-all block backdrop-blur-sm border border-transparent hover:border-white/10"
                    onClick={(e) => e.stopPropagation()}
                    title="Edit Friend"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                </Link>
            </div>

            {/* Profile Image */}
            <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border-4 border-white/10 shadow-xl relative group-hover:border-indigo-500/30 transition-colors z-10 pointer-events-none">
                {friend.imagePath ? (
                    <img
                        src={friend.imagePath}
                        alt={friend.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white">
                        {friend.name.charAt(0).toUpperCase()}
                    </div>
                )}
            </div>

            {/* Name */}
            <h3 className="text-xl font-bold mb-3 text-white z-10 pointer-events-none">{friend.name}</h3>

            {/* Bio */}
            <div className="mb-6 flex-grow z-10 w-full">
                <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed px-3">
                    {friend.bio || 'No bio available.'}
                </p>
            </div>

            {/* Tags */}
            {friend.tags && friend.tags.length > 0 && (
                <div className="mb-6 flex flex-wrap justify-center gap-3 z-10 w-full px-3">
                    {friend.tags.map((tag) => (
                        <span
                            key={tag.id}
                            className={`px-3 py-1 rounded-full text-xs font-medium text-white ${tag.color} bg-opacity-80`}
                        >
                            {tag.name}
                        </span>
                    ))}
                </div>
            )}

            {/* Social Links */}
            <div className="mt-auto pt-6 border-t border-white/5 w-full flex justify-center items-center gap-4 z-10">
                {friend.socials.length > 0 ? (
                    friend.socials.map((social) => (
                        <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-all hover:scale-110"
                            title={social.platform}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {getSocialIcon(social.platform)}
                        </a>
                    ))
                ) : (
                    <span className="text-xs text-gray-600 italic">No connections</span>
                )}
            </div>
        </div>
    );
}
