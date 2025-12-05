import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Layout from '@/components/Layout';
import MediaGallery from '@/components/MediaGallery';

export const dynamic = 'force-dynamic';

export default async function FriendDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const friend = await prisma.friend.findUnique({
        where: { id: parseInt(id) },
        include: {
            socials: true,
            media: {
                orderBy: { createdAt: 'desc' }
            }
        },
    });

    if (!friend) {
        notFound();
    }

    return (
        <Layout>
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Link href="/" className="text-gray-400 hover:text-white flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Friends
                    </Link>
                    <Link href={`/edit/${friend.id}`} className="glass-button">
                        Edit Profile
                    </Link>
                </div>

                {/* Friend Info */}
                <div className="glass-panel p-8 mb-8">
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                        {/* Profile Image */}
                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-xl flex-shrink-0">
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

                        {/* Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-4xl font-bold mb-4 text-white">{friend.name}</h1>
                            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                                {friend.bio || 'No bio available'}
                            </p>

                            {/* Social Links */}
                            {friend.socials.length > 0 && (
                                <div className="flex gap-4 justify-center md:justify-start flex-wrap">
                                    {friend.socials.map((social) => (
                                        <a
                                            key={social.id}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-sm font-medium flex items-center gap-2"
                                        >
                                            {social.platform}
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Media Gallery */}
                <div className="glass-panel p-8">
                    <h2 className="text-2xl font-bold mb-6 text-white">Gallery</h2>
                    <MediaGallery friendId={friend.id} initialMedia={friend.media} />
                </div>
            </div>
        </Layout>
    );
}
