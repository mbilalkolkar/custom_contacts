"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface NotesEditorProps {
    friendId: number;
    initialNotes: string | null;
}

export default function NotesEditor({ friendId, initialNotes }: NotesEditorProps) {
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);
    const [notes, setNotes] = useState(initialNotes || '');
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // We need to fetch the current friend data first to avoid overwriting other fields
            // In a real app, we might use a PATCH endpoint or a more granular update
            // For now, we'll fetch, merge, and put.
            const getRes = await fetch(`/api/friends/${friendId}`);
            if (!getRes.ok) throw new Error('Failed to fetch friend data');
            const currentData = await getRes.json();

            const res = await fetch(`/api/friends/${friendId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...currentData,
                    notes: notes
                }),
            });

            if (res.ok) {
                setIsEditing(false);
                router.refresh();
            }
        } catch (error) {
            console.error('Failed to save notes:', error);
            alert('Failed to save notes. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        setNotes(initialNotes || '');
        setIsEditing(false);
    };

    return (
        <div className="glass-panel p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <svg
                        onClick={() => !isEditing && setIsEditing(true)}
                        className={`w-5 h-5 text-yellow-400 ${!isEditing ? 'cursor-pointer hover:text-yellow-300 hover:scale-110 transition-all' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"

                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Special Notes
                </h2>
            </div>

            {isEditing ? (
                <div className="flex-1 flex flex-col gap-3">
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="glass-input w-full flex-1 min-h-[150px] resize-none p-3 text-sm leading-relaxed"
                        placeholder="Add some notes..."
                        autoFocus
                    />
                    <div className="flex justify-end gap-2">
                        <button
                            onClick={handleCancel}
                            disabled={isSaving}
                            className="px-3 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="glass-button px-4 py-1.5 text-sm flex items-center gap-2"
                        >
                            {isSaving ? (
                                <>
                                    <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Saving...
                                </>
                            ) : (
                                'Save'
                            )}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-white/5 rounded-xl p-4 flex-1 min-h-[100px] text-gray-300 leading-relaxed whitespace-pre-wrap border border-white/5">
                    {notes || <span className="text-gray-500 italic">No notes added yet. Click the icon above to add some.</span>}
                </div>
            )}
        </div>
    );
}
