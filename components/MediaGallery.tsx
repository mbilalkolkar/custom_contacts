"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Media {
    id: number;
    type: string;
    path: string;
    createdAt: Date;
}

interface MediaGalleryProps {
    friendId: number;
    initialMedia: Media[];
}

export default function MediaGallery({ friendId, initialMedia }: MediaGalleryProps) {
    const router = useRouter();
    const [media, setMedia] = useState<Media[]>(initialMedia);
    const [uploading, setUploading] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);

        try {
            for (const file of Array.from(files)) {
                // Upload file
                const formData = new FormData();
                formData.append('file', file);
                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });

                if (!uploadRes.ok) continue;

                const { path } = await uploadRes.json();
                const type = file.type.startsWith('video/') ? 'video' : 'image';

                // Save to database
                const res = await fetch(`/api/friends/${friendId}/media`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type, path }),
                });

                if (res.ok) {
                    const newMedia = await res.json();
                    setMedia((prev) => [newMedia, ...prev]);
                }
            }

            router.refresh();
        } catch (error) {
            console.error('Upload failed:', error);
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (mediaId: number) => {
        if (!confirm('Are you sure you want to delete this media?')) return;

        try {
            const res = await fetch(`/api/friends/${friendId}/media/${mediaId}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setMedia((prev) => prev.filter((m) => m.id !== mediaId));
                router.refresh();
            }
        } catch (error) {
            console.error('Delete failed:', error);
        }
    };

    return (
        <div>
            {/* Upload Button */}
            <div className="mb-6">
                <label className="glass-button cursor-pointer inline-flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    {uploading ? 'Uploading...' : 'Add Photos/Videos'}
                    <input
                        type="file"
                        accept="image/*,video/*"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                        disabled={uploading}
                    />
                </label>
            </div>

            {/* Gallery Grid */}
            {media.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-lg">No photos or videos yet</p>
                    <p className="text-sm mt-2">Click "Add Photos/Videos" to get started</p>
                </div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {media.map((item) => (
                        <div
                            key={item.id}
                            className="relative aspect-square rounded-lg overflow-hidden bg-white/5 group cursor-pointer"
                            onClick={() => setSelectedImage(item.path)}
                        >
                            {item.type === 'video' ? (
                                <video
                                    src={item.path}
                                    className="w-full h-full object-cover"
                                    muted
                                />
                            ) : (
                                <img
                                    src={item.path}
                                    alt="Gallery item"
                                    className="w-full h-full object-cover"
                                />
                            )}

                            {/* Delete Button */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(item.id);
                                }}
                                className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>

                            {/* Video indicator */}
                            {item.type === 'video' && (
                                <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-xs">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-lg"
                        onClick={() => setSelectedImage(null)}
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <img
                        src={selectedImage}
                        alt="Full size"
                        className="max-w-full max-h-full object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
}
