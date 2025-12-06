"use client";

import { useState, useEffect } from 'react';

interface Tag {
    id: number;
    name: string;
    color: string;
}

interface TagSelectorProps {
    selectedTagIds: number[];
    onChange: (ids: number[]) => void;
}

export default function TagSelector({ selectedTagIds, onChange }: TagSelectorProps) {
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTags = async () => {
            try {
                const res = await fetch('/api/tags');
                if (res.ok) {
                    const data = await res.json();
                    setTags(data);
                }
            } catch (error) {
                console.error('Error fetching tags:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTags();
    }, []);

    const toggleTag = (id: number) => {
        if (selectedTagIds.includes(id)) {
            onChange(selectedTagIds.filter(tagId => tagId !== id));
        } else {
            onChange([...selectedTagIds, id]);
        }
    };

    if (loading) return <div className="text-gray-400 text-sm">Loading tags...</div>;

    if (tags.length === 0) {
        return <div className="text-gray-400 text-sm">No tags available. Create some in the Tags page.</div>;
    }

    return (
        <div className="flex flex-wrap gap-2">
            {tags.map((tag) => {
                const isSelected = selectedTagIds.includes(tag.id);
                return (
                    <button
                        key={tag.id}
                        type="button"
                        onClick={() => toggleTag(tag.id)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${isSelected
                                ? `${tag.color} text-white border-transparent`
                                : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30'
                            }`}
                    >
                        {tag.name}
                    </button>
                );
            })}
        </div>
    );
}
