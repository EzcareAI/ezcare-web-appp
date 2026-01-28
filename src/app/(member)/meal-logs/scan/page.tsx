"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageHero from "@/components/PageHero";
import MealScanUpload from "@/components/meals/MealScanUpload";
import type { MealAnalysis } from "@/lib/utils/meal-scoring";

export default function MealScanPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<MealAnalysis | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [mealTitle, setMealTitle] = useState("");

  const handleMealAnalyzed = (
    mealAnalysis: MealAnalysis,
    url: string,
    path: string
  ) => {
    setAnalysis(mealAnalysis);
    setImageUrl(url);
    setImagePath(path);
  };

  const handleSaveMeal = async () => {
    if (!analysis || !imageUrl || !imagePath) return;

    setSaving(true);

    try {
      const res = await fetch("/api/meal-logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: mealTitle || "Scanned Meal",
          meal_type: "lunch",
          score: analysis.score,
          image_url: imageUrl,
          image_path: imagePath,
          notes: analysis.suggestions.join(". "),
          logged_at: new Date().toISOString(),
        }),
      });

      if (res.ok) {
        router.push("/meal-logs");
      } else {
        alert("Failed to save meal");
      }
    } catch (error) {
      console.error("Error saving meal:", error);
      alert("Error saving meal");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      <PageHero
        eyebrow="Nutrition"
        title="Meal Scanner"
        description="Snap a photo to analyze your meal's nutrition score"
      />

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        {!analysis ? (
          <MealScanUpload
            userId="demo-user-123"
            onMealAnalyzed={handleMealAnalyzed}
          />
        ) : (
          <div className="space-y-6">
            {/* Analysis Results */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-4xl font-bold mb-4 shadow-lg">
                {analysis.score}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {analysis.state.charAt(0).toUpperCase() + analysis.state.slice(1)} Meal!
              </h3>
              <div className={`inline-block px-4 py-2 rounded-full ${analysis.bgColor} ${analysis.color} font-semibold`}>
                Nutrition Score: {analysis.score}/100
              </div>
            </div>

            {/* Meal Image */}
            {imageUrl && (
              <div className="rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={imageUrl}
                  alt="Analyzed meal"
                  className="w-full h-64 object-cover"
                />
              </div>
            )}

            {/* Factors */}
            {Object.keys(analysis.factors).length > 0 && (
              <div className="bg-slate-50 rounded-xl p-4">
                <h4 className="font-semibold text-slate-900 mb-3">Analysis Factors</h4>
                <div className="space-y-2 text-sm">
                  {analysis.factors.nutrition_balance && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Nutrition Balance:</span>
                      <span className="font-medium text-slate-900 capitalize">
                        {analysis.factors.nutrition_balance}
                      </span>
                    </div>
                  )}
                  {analysis.factors.processing_level && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Processing Level:</span>
                      <span className="font-medium text-slate-900 capitalize">
                        {analysis.factors.processing_level}
                      </span>
                    </div>
                  )}
                  {analysis.factors.meal_timing && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Meal Timing:</span>
                      <span className="font-medium text-slate-900 capitalize">
                        {analysis.factors.meal_timing}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {analysis.suggestions.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <span>💡</span>
                  <span>Suggestions</span>
                </h4>
                <ul className="space-y-2 text-sm text-blue-800">
                  {analysis.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-slate-200">
              <button
                onClick={() => {
                  setAnalysis(null);
                  setImageUrl(null);
                  setImagePath(null);
                }}
                className="flex-1 h-12 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Scan Another
              </button>
              <button
                onClick={handleSaveMeal}
                disabled={saving}
                className="flex-1 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save to Logs"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
