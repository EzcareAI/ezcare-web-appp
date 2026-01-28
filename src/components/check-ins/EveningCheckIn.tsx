"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveEveningCheckIn } from "@/lib/data/check-ins";
import type { EveningCheckInData } from "@/lib/types/check-ins";

interface Props {
  userId?: string;
  onComplete?: () => void;
}

export default function EveningCheckIn({ userId, onComplete }: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<EveningCheckInData>({
    day_reflection: "",
    stress_level: 3,
    meal_satisfaction: 3,
    tomorrow_focus: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await saveEveningCheckIn(userId ?? "", formData);
      if (result) {
        onComplete?.();
        router.refresh();
      }
    } catch (error) {
      console.error('Error submitting evening check-in:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const ratingOptions = [
    { value: 1, label: "Poor", emoji: "😫", color: "bg-red-400" },
    { value: 2, label: "Below Average", emoji: "😕", color: "bg-orange-400" },
    { value: 3, label: "Average", emoji: "😐", color: "bg-yellow-400" },
    { value: 4, label: "Good", emoji: "😊", color: "bg-green-400" },
    { value: 5, label: "Excellent", emoji: "😄", color: "bg-blue-400" },
  ];

  const stressOptions = [
    { value: 1, label: "Very Low", emoji: "😌", color: "bg-green-400" },
    { value: 2, label: "Low", emoji: "🙂", color: "bg-blue-400" },
    { value: 3, label: "Moderate", emoji: "😐", color: "bg-yellow-400" },
    { value: 4, label: "High", emoji: "😰", color: "bg-orange-400" },
    { value: 5, label: "Very High", emoji: "😫", color: "bg-red-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="text-4xl mb-4">🌙</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Evening Reflection
        </h1>
        <p className="text-slate-600">
          Let's reflect on your day and prepare for tomorrow
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Day Reflection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            How was your day overall?
          </h3>
          <textarea
            value={formData.day_reflection}
            onChange={(e) => setFormData(prev => ({ ...prev, day_reflection: e.target.value }))}
            placeholder="Share your thoughts about today... What went well? What could be better?"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={4}
            required
          />
        </div>

        {/* Stress Level */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            What was your stress level today?
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {stressOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, stress_level: option.value }))}
                className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                  formData.stress_level === option.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${option.color} mb-2`}>
                  <span className="text-lg">{option.emoji}</span>
                </div>
                <span className="text-xs font-medium text-slate-700">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Meal Satisfaction */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            How satisfied are you with your meals today?
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {ratingOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, meal_satisfaction: option.value }))}
                className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                  formData.meal_satisfaction === option.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${option.color} mb-2`}>
                  <span className="text-lg">{option.emoji}</span>
                </div>
                <span className="text-xs font-medium text-slate-700">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tomorrow's Focus */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            What's your main focus for tomorrow?
          </h3>
          <input
            type="text"
            value={formData.tomorrow_focus}
            onChange={(e) => setFormData(prev => ({ ...prev, tomorrow_focus: e.target.value }))}
            placeholder="What do you want to prioritize tomorrow?"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !formData.day_reflection.trim() || !formData.tomorrow_focus.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          {isSubmitting ? 'Saving...' : 'Complete Evening Check-in'}
        </button>
      </form>
    </div>
  );
}
