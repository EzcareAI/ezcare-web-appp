"use client";

import { useState, useRef } from "react";
import { uploadMealImage } from "@/lib/storage/meal-images";
import { analyzeMeal, type MealAnalysis } from "@/lib/utils/meal-scoring";

interface Props {
  userId: string;
  onMealAnalyzed: (analysis: MealAnalysis, imageUrl: string, imagePath: string) => void;
}

export default function MealScanUpload({ userId, onMealAnalyzed }: Props) {
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mealTitle, setMealTitle] = useState("");
  const [mealType, setMealType] = useState("lunch");
  const [notes, setNotes] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Please provide meal image');
      return;
    }

    setError(null);
    setUploading(true);

    try {
      // 1. Upload image
      const uploadResult = await uploadMealImage(selectedFile, userId);

      if (!uploadResult.success || !uploadResult.url || !uploadResult.path) {
        throw new Error(uploadResult.error || 'Upload failed');
      }

      setUploading(false);
      setAnalyzing(true);

      // 2. Call AI Analysis API
      const res = await fetch("/api/meal-logs/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadResult.url })
      });

      if (!res.ok) throw new Error("Analysis failed");

      const data = await res.json();

      // 3. State Updates
      setMealTitle(data.title);
      setMealType(data.meal_type);
      setNotes(`${data.reasoning}\n\nMacros: ${data.calories}kcal | P: ${data.protein}g | C: ${data.carbs}g | F: ${data.fats}g`);

      // 4. Construct Analysis Object for Parent
      const analysis: MealAnalysis = {
        score: data.score,
        state: data.score > 80 ? 'excellent' : data.score > 60 ? 'good' : data.score > 40 ? 'fair' : 'poor',
        color: data.score > 60 ? 'text-green-600' : data.score > 40 ? 'text-yellow-600' : 'text-red-600',
        bgColor: data.score > 60 ? 'bg-green-100' : data.score > 40 ? 'bg-yellow-100' : 'bg-red-100',
        factors: {},
        suggestions: data.suggestions
      };

      onMealAnalyzed(analysis, uploadResult.url, uploadResult.path);
    } catch (e) {
      console.error(e);
      setError("Failed to analyze meal with AI. Please try again.");
    } finally {
      setUploading(false);
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setMealTitle("");
    setNotes("");
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-slate-900 mb-2">📸 Scan Your Meal</h3>
        <p className="text-sm text-slate-600">Upload a photo to analyze nutrition</p>
      </div>

      {!previewUrl ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="w-full h-48 border-2 border-dashed border-slate-300 rounded-xl hover:border-slate-400 transition-colors flex flex-col items-center justify-center gap-2 text-slate-600 hover:text-slate-700 disabled:opacity-50"
        >
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-sm font-medium">Take or Upload Photo</span>
          <span className="text-xs text-slate-500">PNG, JPG up to 5MB</span>
        </button>
      ) : (
        <div className="space-y-3">
          <div className="relative">
            <img
              src={previewUrl}
              alt="Meal preview"
              className="w-full h-48 object-cover rounded-xl border border-slate-200"
            />
            <button
              type="button"
              onClick={handleReset}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Meal Title *</label>
              <input
                type="text"
                value={mealTitle}
                onChange={(e) => setMealTitle(e.target.value)}
                placeholder="e.g., Grilled Salmon with Vegetables"
                className="w-full h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Meal Type</label>
              <select
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                className="w-full h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Notes (optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="How did this meal make you feel?"
                className="w-full min-h-[80px] rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={uploading || analyzing || !selectedFile}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? '📤 Uploading...' : analyzing ? '✨ Analyzing with AI...' : '✨ Analyze Meal'}
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileSelect}
        className="hidden"
      />

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{error}</p>
      )}
    </div>
  );
}
