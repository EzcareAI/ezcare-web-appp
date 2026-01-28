"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveMorningCheckIn } from "@/lib/data/check-ins";
import type { MorningCheckInData } from "@/lib/types/check-ins";

interface Props {
  userId?: string;
  onComplete?: () => void;
}

export default function MorningCheckIn({ userId, onComplete }: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<MorningCheckInData>({
    mood_level: 3,
    energy_level: 3,
    sleep_quality: 3,
    daily_goals: [],
  });
  const [newGoal, setNewGoal] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await saveMorningCheckIn(userId ?? "", formData);
      if (result) {
        onComplete?.();
        router.refresh();
      }
    } catch (error) {
      console.error('Error submitting morning check-in:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addGoal = () => {
    if (newGoal.trim() && formData.daily_goals.length < 3) {
      setFormData(prev => ({
        ...prev,
        daily_goals: [...prev.daily_goals, newGoal.trim()]
      }));
      setNewGoal("");
    }
  };

  const removeGoal = (index: number) => {
    setFormData(prev => ({
      ...prev,
      daily_goals: prev.daily_goals.filter((_, i) => i !== index)
    }));
  };

  const ratingOptions = [
    { value: 1, label: "Poor", emoji: "😫", color: "bg-red-400" },
    { value: 2, label: "Below Average", emoji: "😕", color: "bg-orange-400" },
    { value: 3, label: "Average", emoji: "😐", color: "bg-yellow-400" },
    { value: 4, label: "Good", emoji: "😊", color: "bg-green-400" },
    { value: 5, label: "Excellent", emoji: "😄", color: "bg-blue-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="text-4xl mb-4">🌅</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Good Morning!
        </h1>
        <p className="text-slate-600">
          Let's start your day with a quick check-in
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sleep Quality */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            How was your sleep last night?
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {ratingOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, sleep_quality: option.value }))}
                className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                  formData.sleep_quality === option.value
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

        {/* Mood Level */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            How are you feeling this morning?
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {ratingOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, mood_level: option.value }))}
                className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                  formData.mood_level === option.value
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

        {/* Energy Level */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            What's your energy level?
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {ratingOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, energy_level: option.value }))}
                className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                  formData.energy_level === option.value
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

        {/* Daily Goals */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-900 mb-4">
            What are your goals for today? (up to 3)
          </h3>
          
          {formData.daily_goals.length > 0 && (
            <div className="space-y-2 mb-4">
              {formData.daily_goals.map((goal, index) => (
                <div key={index} className="flex items-center justify-between bg-slate-50 rounded-lg p-3">
                  <span className="text-slate-700">{goal}</span>
                  <button
                    type="button"
                    onClick={() => removeGoal(index)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {formData.daily_goals.length < 3 && (
            <div className="flex gap-2">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Add a goal for today..."
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addGoal())}
              />
              <button
                type="button"
                onClick={addGoal}
                disabled={!newGoal.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          {isSubmitting ? 'Saving...' : 'Complete Morning Check-in'}
        </button>
      </form>
    </div>
  );
}
