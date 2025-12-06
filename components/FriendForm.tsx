"use client";

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import ImageUpload from './ImageUpload';
import SocialPlatformSelect from './SocialPlatformSelect';
import CustomDatePicker from './CustomDatePicker';
import TagSelector from './TagSelector';

interface Social {
    platform: string;
    url: string;
}

interface FriendFormProps {
    initialData?: {
        id?: number;
        name: string;
        bio: string | null;
        email: string | null;
        phone: string | null;
        address: string | null;
        notes: string | null;
        imagePath: string | null;
        birthday: Date | string | null;
        createdAt: Date | string;
        socials: Social[];
        tags?: { id: number }[];
    };
    isEdit?: boolean;
}

export default function FriendForm({ initialData, isEdit = false }: FriendFormProps) {
    const router = useRouter();
    const [name, setName] = useState(initialData?.name || '');
    const [bio, setBio] = useState(initialData?.bio || '');
    const [email, setEmail] = useState(initialData?.email || '');
    const [phone, setPhone] = useState(initialData?.phone || '');
    const [address, setAddress] = useState(initialData?.address || '');
    const [notes, setNotes] = useState(initialData?.notes || '');
    const [birthday, setBirthday] = useState<Date | null>(initialData?.birthday ? new Date(initialData.birthday) : null);
    const [createdAt, setCreatedAt] = useState<Date | null>(initialData?.createdAt ? new Date(initialData.createdAt) : new Date());
    const [image, setImage] = useState<File | null>(null);
    const [socials, setSocials] = useState<Social[]>(initialData?.socials || []);
    const [selectedTagIds, setSelectedTagIds] = useState<number[]>(initialData?.tags?.map(t => t.id) || []);
    const [loading, setLoading] = useState(false);

    const handleImageSelected = (file: File) => {
        setImage(file);
    };

    const handleAddSocial = () => {
        setSocials([...socials, { platform: '', url: '' }]);
    };

    const handleRemoveSocial = (index: number) => {
        setSocials(socials.filter((_, i) => i !== index));
    };

    const handleSocialChange = (index: number, field: keyof Social, value: string) => {
        const newSocials = [...socials];
        newSocials[index][field] = value;
        setSocials(newSocials);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imagePath = initialData?.imagePath || null;

            if (image) {
                const formData = new FormData();
                formData.append('file', image);
                const uploadRes = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });
                const data = await uploadRes.json();
                imagePath = data.path;
            }

            const friendData = {
                name,
                bio,
                email,
                phone,
                address,
                notes,
                birthday: birthday || null,
                createdAt,
                imagePath,
                socials: socials.filter(s => s.platform && s.url),
                tags: selectedTagIds,
            };

            const url = isEdit ? `/api/friends/${initialData?.id}` : '/api/friends';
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
            console.error('Error saving friend:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="glass-panel p-10 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-center text-white">
                {isEdit ? 'Edit Friend' : 'Add New Friend'}
            </h2>

            <div className="space-y-8">
                <div className="flex justify-center mb-8">
                    <ImageUpload onImageSelected={handleImageSelected} currentImage={initialData?.imagePath} />
                </div>

                <div>
                    <label className="block text-gray-300 mb-2 text-sm font-medium">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="glass-input w-full"
                        placeholder="e.g. Sarah Connor"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-300 mb-2 text-sm font-medium">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="glass-input w-full"
                            placeholder="sarah@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2 text-sm font-medium">Phone</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="glass-input w-full"
                            placeholder="+1 (555) 000-0000"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-300 mb-2 text-sm font-medium">Address</label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="glass-input w-full"
                        placeholder="123 Skynet Blvd, Los Angeles, CA"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-300 mb-2 text-sm font-medium">Birthday</label>
                        <CustomDatePicker
                            selected={birthday}
                            onChange={(date) => setBirthday(date)}
                            placeholderText="Select birthday"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2 text-sm font-medium">Friend Since</label>
                        <CustomDatePicker
                            selected={createdAt}
                            onChange={(date) => setCreatedAt(date)}
                            placeholderText="Select date"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-300 mb-2 text-sm font-medium">Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="glass-input w-full h-28 resize-none"
                        placeholder="Tell us a bit about them..."
                    />
                </div>

                <div>
                    <label className="block text-gray-300 mb-2 text-sm font-medium">Special Notes</label>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="glass-input w-full h-28 resize-none"
                        placeholder="Birthday, favorite food, how you met..."
                    />
                </div>

                <div>
                    <label className="block text-gray-300 mb-3 text-sm font-medium">Tags</label>
                    <TagSelector
                        selectedTagIds={selectedTagIds}
                        onChange={setSelectedTagIds}
                    />
                </div>

                <div>
                    <label className="block text-gray-300 mb-3 text-sm font-medium">Social Links</label>
                    <div className="space-y-4">
                        {socials.map((social, index) => (
                            <div key={index} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full bg-white/5 p-4 rounded-xl">
                                <SocialPlatformSelect
                                    value={social.platform}
                                    onChange={(value) => handleSocialChange(index, 'platform', value)}
                                />
                                <input
                                    type="url"
                                    value={social.url}
                                    onChange={(e) => handleSocialChange(index, 'url', e.target.value)}
                                    className="glass-input flex-1 min-w-0 text-sm py-2.5"
                                    placeholder="URL"
                                    style={{
                                        border: '2px solid rgb(99, 102, 241)',
                                        background: 'rgba(15, 22, 41, 0.9)',
                                        color: 'white'
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveSocial(index)}
                                    className="p-2.5 text-red-400 hover:text-red-300 transition-colors flex-shrink-0 self-end sm:self-center"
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
                        className="mt-6 glass-button inline-flex items-center gap-2 text-sm py-2.5 px-5"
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
