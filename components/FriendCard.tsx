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
}

import {
    TwitterIcon, InstagramIcon, LinkedInIcon, FacebookIcon, GitHubIcon,
    YouTubeIcon, TikTokIcon, SpotifyIcon, DiscordIcon, TwitchIcon,
    RedditIcon, WhatsAppIcon, TelegramIcon, SnapchatIcon, getSocialIcon
} from './SocialIcons';

export default function FriendCard({ friend }: { friend: Friend }) {
    return (
        <div className="glass-panel p-8 flex flex-col items-center text-center hover:scale-[1.02] transition-all duration-300 group relative">
            {/* Clickable area to view details */}
            <Link href={`/friend/${friend.id}`} className="absolute inset-0 z-0" />

            {/* Profile Image */}
            <div className="w-28 h-28 rounded-full overflow-hidden mb-5 border-4 border-white/20 shadow-xl relative group-hover:border-white/30 transition-colors z-10 pointer-events-none">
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
            <h3 className="text-2xl font-bold mb-3 text-white z-10 pointer-events-none">{friend.name}</h3>

            {/* Bio */}
            <p className="text-sm text-gray-300 mb-6 line-clamp-3 leading-relaxed px-2 min-h-[60px] z-10 pointer-events-none">
                {friend.bio || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mb-6 justify-center items-center flex-wrap z-10">
                {friend.socials.length > 0 ? (
                    friend.socials.map((social) => (
                        <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:scale-110 transition-transform relative z-10"
                            title={social.platform}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {getSocialIcon(social.platform)}
                        </a>
                    ))
                ) : (
                    <>
                        <div className="opacity-30 pointer-events-none"><TwitterIcon /></div>
                        <div className="opacity-30 pointer-events-none"><InstagramIcon /></div>
                        <div className="opacity-30 pointer-events-none"><LinkedInIcon /></div>
                    </>
                )}
            </div>

            {/* Edit Button */}
            <div className="mt-auto w-full z-10">
                <Link
                    href={`/edit/${friend.id}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-sm transition-all text-center block font-medium relative z-10"
                    onClick={(e) => e.stopPropagation()}
                >
                    Edit
                </Link>
            </div>
        </div>
    );
}
