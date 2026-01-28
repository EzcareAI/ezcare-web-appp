"use client";

import { useState } from "react";
import type { Database } from "@/lib/supabase/types";
import { getMealTypeIcon, getScoreColor, getScoreLabel } from "@/lib/data/meal-analytics";

type MealLog = Database["public"]["Tables"]["meal_logs"]["Row"];

interface Props {
  meal: MealLog;
  onClose: () => void;
  onEdit: (meal: MealLog) => void;
  onDelete: (id: string) => void;
}

export default function MealDetailModal({ meal, onClose, onEdit, onDelete }: Props) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const mealIcon = getMealTypeIcon(meal.meal_type || 'balanced');
  const scoreColor = meal.score ? getScoreColor(meal.score) : 'text-slate-600';
  const scoreLabel = meal.score ? getScoreLabel(meal.score) : 'Not rated';

  const getScoreCategory = (score: number | null) => {
    if (!score) return null;
    if (score >= 80) return { label: 'Good', color: 'bg-green-100 text-green-700', icon: '✓' };
    if (score >= 60) return { label: 'Could Improve', color: 'bg-yellow-100 text-yellow-700', icon: '⚠' };
    return { label: 'Bad', color: 'bg-red-100 text-red-700', icon: '✗' };
  };

  const category = getScoreCategory(meal.score);

  const handleDelete = () => {
    onDelete(meal.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {meal.image_url && (
          <div className="relative h-64 w-full">
            <img
              src={meal.image_url}
              alt={meal.title}
              className="w-full h-full object-cover rounded-t-3xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
            >
              <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="p-6 space-y-6">
          {!meal.image_url && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{mealIcon}</span>
              </div>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{meal.title}</h2>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm uppercase tracking-wide text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                {meal.meal_type || 'meal'}
              </span>
              {meal.logged_at && (
                <span className="text-sm text-slate-600">
                  {new Date(meal.logged_at).toLocaleDateString([], { 
                    month: 'long', 
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              )}
            </div>
          </div>

          {meal.score !== null && category && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Nutrition Score</h3>
                <div className={`px-4 py-2 rounded-full font-semibold ${category.color} flex items-center gap-2`}>
                  <span>{category.icon}</span>
                  <span>{category.label}</span>
                </div>
              </div>
              
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Score</span>
                  <span className={`text-2xl font-bold ${scoreColor}`}>{meal.score}/100</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all ${
                      meal.score >= 80 ? 'bg-green-500' : 
                      meal.score >= 60 ? 'bg-yellow-500' : 
                      'bg-red-500'
                    }`}
                    style={{ width: `${meal.score}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2">{scoreLabel}</p>
              </div>
            </div>
          )}

          {meal.notes && (
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-900">Notes</h3>
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-slate-700 leading-relaxed">{meal.notes}</p>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={() => {
                onEdit(meal);
                onClose();
              }}
              className="flex-1 h-12 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-colors"
            >
              Edit Meal
            </button>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="h-12 px-6 rounded-xl border-2 border-red-500 text-red-500 hover:bg-red-50 font-semibold transition-colors"
            >
              Delete
            </button>
          </div>
        </div>

        {showDeleteConfirm && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-3xl">
            <div className="bg-white rounded-2xl p-6 max-w-sm mx-4 shadow-xl">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Delete Meal?</h3>
              <p className="text-sm text-slate-600 mb-6">
                Are you sure you want to delete this meal log? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 h-11 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 h-11 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
