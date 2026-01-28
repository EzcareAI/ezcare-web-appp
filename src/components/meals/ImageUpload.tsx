"use client";

import { useState, useRef } from "react";
import { uploadMealImage, deleteMealImage } from "@/lib/storage/meal-images";

interface Props {
  userId: string;
  currentImageUrl?: string | null;
  currentImagePath?: string | null;
  onImageChange: (url: string | null, path: string | null) => void;
}

export default function ImageUpload({ userId, currentImageUrl, currentImagePath, onImageChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    setError(null);
    setUploading(true);

    if (currentImagePath) {
      await deleteMealImage(currentImagePath);
    }

    const result = await uploadMealImage(file, userId);
    setUploading(false);

    if (result.success && result.url && result.path) {
      onImageChange(result.url, result.path);
    } else {
      setError(result.error || 'Upload failed');
    }
  };

  const handleDelete = async () => {
    if (!currentImagePath) return;

    setUploading(true);
    const result = await deleteMealImage(currentImagePath);
    setUploading(false);

    if (result.success) {
      onImageChange(null, null);
      setShowDeleteModal(false);
    } else {
      setError(result.error || 'Delete failed');
    }
  };

  return (
    <div className="space-y-3">
      {currentImageUrl ? (
        <div className="relative">
          <img
            src={currentImageUrl}
            alt="Meal preview"
            className="w-full h-48 object-cover rounded-xl border border-slate-200"
          />
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="w-full h-48 border-2 border-dashed border-slate-300 rounded-xl hover:border-slate-400 transition-colors flex flex-col items-center justify-center gap-2 text-slate-600 hover:text-slate-700 disabled:opacity-50"
        >
          {uploading ? (
            <>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600"></div>
              <span className="text-sm">Uploading...</span>
            </>
          ) : (
            <>
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium">Click to upload meal image</span>
              <span className="text-xs text-slate-500">PNG, JPG up to 5MB</span>
            </>
          )}
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Delete Image?</h3>
            <p className="text-sm text-slate-600 mb-6">
              Are you sure you want to delete this meal image? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 h-11 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={uploading}
                className="flex-1 h-11 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors disabled:opacity-50"
              >
                {uploading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
