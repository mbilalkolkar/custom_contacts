import { useState, ChangeEvent } from 'react';

interface ImageUploadProps {
    onImageSelected: (file: File) => void;
    currentImage?: string | null;
}

export default function ImageUpload({ onImageSelected, currentImage }: ImageUploadProps) {
    const [preview, setPreview] = useState<string | null>(currentImage || null);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onImageSelected(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <label className="cursor-pointer group">
                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-dashed border-indigo-500/50 hover:border-indigo-400 flex items-center justify-center relative bg-white/5 transition-all group-hover:scale-105">
                    {preview ? (
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center p-4 w-full h-full">
                            <svg className="w-10 h-10 mb-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            <span className="text-gray-300 text-sm font-medium leading-tight">Upload Photo</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-sm font-medium">{preview ? 'Change Photo' : 'Click to Upload'}</span>
                    </div>
                </div>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />
            </label>
            <p className="text-xs text-gray-400">Click the circle above to upload a profile picture</p>
        </div>
    );
}
