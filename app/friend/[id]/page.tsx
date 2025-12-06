import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Layout from '@/components/Layout';
import MediaGallery from '@/components/MediaGallery';
import NotesEditor from '@/components/NotesEditor';

import { getSocialIcon } from '@/components/SocialIcons';

export const dynamic = 'force-dynamic';

export default async function FriendDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const friend = await prisma.friend.findUnique({
        where: { id: parseInt(id) },
        include: {
            socials: true,
            tags: true,
            media: {
                orderBy: { createdAt: 'desc' }
            }
        },
    });

    if (!friend) {
        notFound();
    }

    const friendSince = new Date(friend.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
    });

    return (
        <Layout>
            <div className="max-w-6xl mx-auto">
                {/* Navigation Header */}
                <div className="flex items-center justify-between mb-10">
                    <Link href="/" className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Friends
                    </Link>
                    <Link href={`/edit/${friend.id}`} className="glass-button">
                        Edit Profile
                    </Link>
                </div>

                {/* Hero Profile Section */}
                <div className="glass-panel p-0 overflow-hidden mb-12 relative">
                    {/* Blurred Background Glow */}
                    <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 blur-3xl" />

                    <div className="relative p-8 md:p-10">
                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                            {/* Profile Image with Ring */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 blur transition duration-500" />
                                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-[#0f1629] shadow-2xl flex-shrink-0 bg-[#0f1629]">
                                    {friend.imagePath ? (
                                        <img
                                            src={friend.imagePath}
                                            alt={friend.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-5xl font-bold text-white">
                                            {friend.name.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Info & Stats */}
                            <div className="flex-1 text-center md:text-left w-full">
                                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-4 mb-4">
                                    <div>
                                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{friend.name}</h1>
                                        <p className="text-indigo-400 font-medium">Friend since {friendSince}</p>
                                    </div>

                                    {/* Quick Stats */}
                                    <div className="flex gap-6 bg-white/5 px-6 py-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-center">
                                            <div className="text-xl font-bold text-white">{friend.socials.length}</div>
                                            <div className="text-xs text-gray-400 uppercase tracking-wider">Connections</div>
                                        </div>
                                        <div className="w-px bg-white/10" />
                                        <div className="text-center">
                                            <div className="text-xl font-bold text-white">{friend.media.length}</div>
                                            <div className="text-xs text-gray-400 uppercase tracking-wider">Moments</div>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-300 text-lg mb-4 leading-relaxed max-w-3xl">
                                    {friend.bio || 'No bio available'}
                                </p>

                                {/* Tags */}
                                {friend.tags && friend.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {friend.tags.map((tag) => (
                                            <span
                                                key={tag.id}
                                                className={`px-3 py-1 rounded-full text-sm font-medium text-white ${tag.color}`}
                                            >
                                                {tag.name}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Contact Details Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                                    {friend.email && (
                                        <div className="flex items-center gap-3 text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                                            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <span className="truncate">{friend.email}</span>
                                        </div>
                                    )}
                                    {friend.phone && (
                                        <div className="flex items-center gap-3 text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                                            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                            </div>
                                            <span>{friend.phone}</span>
                                        </div>
                                    )}
                                    {friend.address && (
                                        <div className="flex items-center gap-3 text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                                            <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                            </div>
                                            <span className="truncate">{friend.address}</span>
                                        </div>
                                    )}
                                    {friend.birthday && (
                                        <div className="flex items-center gap-3 text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                                            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center text-yellow-400">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" />
                                                </svg>
                                            </div>
                                            <span>{new Date(friend.birthday).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Social Links */}
                                {friend.socials.length > 0 && (
                                    <div className="flex gap-3 flex-wrap justify-center md:justify-start">
                                        {friend.socials.map((social) => (
                                            <a
                                                key={social.id}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-105 text-sm font-medium flex items-center gap-2 border border-white/5 hover:border-white/20"
                                            >
                                                <div className="w-5 h-5 flex items-center justify-center">
                                                    {getSocialIcon(social.platform)}
                                                </div>
                                                {social.platform}
                                                <svg className="w-3 h-3 text-gray-400 ml-1 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                </svg>
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Grid: Notes & Media */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Special Notes (1/3 width) */}
                    <div className="lg:col-span-1">
                        <NotesEditor friendId={friend.id} initialNotes={friend.notes} />
                    </div>

                    {/* Media Gallery (2/3 width) */}
                    <div className="lg:col-span-2">
                        <div className="glass-panel p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    Gallery
                                </h2>
                            </div>
                            <MediaGallery friendId={friend.id} initialMedia={friend.media} />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
