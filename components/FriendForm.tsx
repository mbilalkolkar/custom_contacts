"use client";

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import ImageUpload from './ImageUpload';

interface Social {
    platform: string;
    url: string;
}

interface FriendFormProps {
    initialData?: {
        id?: number;
        name: string;
        bio: string | null;
        imagePath: string | null;
        socials: Social[];
    };
    isEdit?: boolean;
}

const POPULAR_PLATFORMS = [
    'Twitter',
    'Instagram',
    'Facebook',
    'LinkedIn',
    'GitHub',
    'YouTube',
    'TikTok',
    'Spotify',
    'Discord',
    'Twitch',
    'Reddit',
    'WhatsApp',
    'Telegram',
    'Snapchat',
    'Pinterest',
    'Medium',
    'Behance',
    'Dribbble',
    'SoundCloud',
    'Apple Music',
    'Custom'
];

export default function FriendForm({ initialData, isEdit = false }: FriendFormProps) {
    const router = useRouter();
    const [name, setName] = useState(initialData?.name || '');
    const [bio, setBio] = useState(initialData?.bio || '');
    const [socials, setSocials] = useState<Social[]>(initialData?.socials || []);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    const handleAddSocial = () => {
        setSocials([...socials, { platform: '', url: '' }]);
    };

    const handleSocialChange = (index: number, field: keyof Social, value: string) => {
        const newSocials = [...socials];
        newSocials[index][field] = value;
        setSocials(newSocials);
    };

    const handleRemoveSocial = (index: number) => {
        setSocials(socials.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imagePath = initialData?.imagePath || null;

            if (imageFile) {
                const formData = new FormData();
                formData.append('file', imageFile);
                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });
                if (uploadRes.ok) {
                    const data = await uploadRes.json();
                    imagePath = data.path;
                }
            }

            const friendData = {
                name,
                bio,
                imagePath,
                socials: socials.filter(s => s.platform && s.url),
            };

            const url = isEdit && initialData?.id ? `/api/friends/${initialData.id}` : '/api/friends';
            const method = isEdit ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(friendData),
            });

            if (res.ok) {
                router.push('/');
                router.refresh();
            }
        } catch (error) {
            console.error('Failed to save friend', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="glass-panel p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">{isEdit ? 'Edit Friend' : 'Add New Friend'}</h2>

            <div className="mb-8 flex justify-center">
                <ImageUpload
                    onImageSelected={setImageFile}
                    currentImage={initialData?.imagePath}
                />
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="glass-input"
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-400 mb-1">Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="glass-input h-24 resize-none"
                        placeholder="Tell us about them..."
                    />
                </div>

                <div>
                    <label className="block text-sm text-gray-400 mb-2">Social Links & Contacts</label>
                    <div className="space-y-3">
                        {socials.map((social, index) => (
                            <div key={index} className="flex gap-2">
                                <select
                                    value={social.platform}
                                    onChange={(e) => handleSocialChange(index, 'platform', e.target.value)}
                                    className="glass-input w-1/3"
                                >
                                    <option value="">Select Platform</option>
                                    {POPULAR_PLATFORMS.map((platform) => (
                                        <option key={platform} value={platform}>
                                            {platform}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="url"
                                    value={social.url}
                                    onChange={(e) => handleSocialChange(index, 'url', e.target.value)}
                                    className="glass-input flex-1"
                                    placeholder="https://..."
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveSocial(index)}
                                    className="p-2 text-red-400 hover:text-red-300 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={handleAddSocial}
                        className="mt-3 text-sm text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Social Link
                    </button>
                </div>

                <div className="pt-6">
                    <button
                        type="submit"
                        disabled={loading}
                        className="glass-button w-full flex justify-center items-center gap-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Saving...
                            </>
                        ) : (
                            'Save Friend'
                        )}
                    </button>
                </div>
            </div>
        </form>
    );
}
