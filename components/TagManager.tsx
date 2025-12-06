"use client";

import { useState, useEffect } from 'react';

interface Tag {
    id: number;
    name: string;
    color: string;
}

const COLORS = [
    { name: 'Red', value: 'bg-red-500' },
    { name: 'Orange', value: 'bg-orange-500' },
    { name: 'Amber', value: 'bg-amber-500' },
    { name: 'Green', value: 'bg-green-500' },
    { name: 'Emerald', value: 'bg-emerald-500' },
    { name: 'Teal', value: 'bg-teal-500' },
    { name: 'Cyan', value: 'bg-cyan-500' },
    { name: 'Blue', value: 'bg-blue-500' },
    { name: 'Indigo', value: 'bg-indigo-500' },
    { name: 'Violet', value: 'bg-violet-500' },
    { name: 'Purple', value: 'bg-purple-500' },
    { name: 'Fuchsia', value: 'bg-fuchsia-500' },
    { name: 'Pink', value: 'bg-pink-500' },
    { name: 'Rose', value: 'bg-rose-500' },
];

export default function TagManager() {
    const [tags, setTags] = useState<Tag[]>([]);
    const [name, setName] = useState('');
    const [selectedColor, setSelectedColor] = useState(COLORS[8].value); // Default Indigo
    const [editingId, setEditingId] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchTags();
    }, []);

    const fetchTags = async () => {
        const res = await fetch('/api/tags');
        if (res.ok) {
            const data = await res.json();
            setTags(data);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const url = editingId ? `/api/tags/${editingId}` : '/api/tags';
            const method = editingId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, color: selectedColor }),
            });

            if (res.ok) {
                setName('');
                setEditingId(null);
                fetchTags();
            }
        } catch (error) {
            console.error('Error saving tag:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (tag: Tag) => {
        setName(tag.name);
        setSelectedColor(tag.color);
        setEditingId(tag.id);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this tag?')) return;

        try {
            const res = await fetch(`/api/tags/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchTags();
            }
        } catch (error) {
            console.error('Error deleting tag:', error);
        }
    };

    const handleCancel = () => {
        setName('');
        setEditingId(null);
        setSelectedColor(COLORS[8].value);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="glass-panel p-6 mb-8">
                <h2 className="text-xl font-bold text-white mb-4">
                    {editingId ? 'Edit Tag' : 'Create New Tag'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-300 mb-2 text-sm font-medium">Tag Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="glass-input w-full"
                            placeholder="e.g. Gaming, Work, Family"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-300 mb-2 text-sm font-medium">Color</label>
                        <div className="flex flex-wrap gap-4">
                            {COLORS.map((color) => (
                                <button
                                    key={color.name}
                                    type="button"
                                    onClick={() => setSelectedColor(color.value)}
                                    className={`w-12 h-12 rounded-lg transition-all ${color.value} ${selectedColor === color.value
                                        ? 'ring-2 ring-white scale-110'
                                        : 'opacity-70 hover:opacity-100 hover:scale-105'
                                        }`}
                                    title={color.name}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        {editingId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="glass-button px-6 py-2"
                        >
                            {loading ? 'Saving...' : (editingId ? 'Update Tag' : 'Create Tag')}
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {tags.map((tag) => (
                    <div key={tag.id} className="glass-panel p-6 flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-md ${tag.color}`}></div>
                            <span className="text-white font-medium">{tag.name}</span>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => handleEdit(tag)}
                                className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </button>
                            <button
                                onClick={() => handleDelete(tag.id)}
                                className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
