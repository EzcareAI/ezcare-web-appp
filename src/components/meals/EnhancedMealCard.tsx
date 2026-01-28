"use client";

import { useState } from "react";
import type { Database } from "@/lib/supabase/types";
import { getMealTypeIcon, getScoreColor, getScoreLabel } from "@/lib/data/meal-analytics";

type MealLog = Database["public"]["Tables"]["meal_logs"]["Row"];

interface Props {
  log: MealLog;
  onEdit: (log: MealLog) => void;
  onDelete: (id: string) => void;
  onOpenDetail: (log: MealLog) => void;
  loading: boolean;
}

export default function EnhancedMealCard({ log, onEdit, onDelete, onOpenDetail, loading }: Props) {
  const [imageError, setImageError] = useState(false);
  const mealIcon = getMealTypeIcon(log.meal_type || 'balanced');
  const scoreColor = log.score ? getScoreColor(log.score) : 'text-slate-600';
  const scoreLabel = log.score ? getScoreLabel(log.score) : 'Not rated';

  return (
    <div 
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-all hover:border-slate-300 cursor-pointer"
      onClick={() => onOpenDetail(log)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDetail(log);
        }
      }}
      aria-label={`View details for ${log.title}`}
    >
      {log.image_url && !imageError && (
        <div className="mb-4 -mx-5 -mt-5">
          <img
            src={log.image_url}
            alt={log.title}
            className="w-full h-48 object-cover rounded-t-2xl"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        </div>
      )}
      
      {/* Show placeholder if image failed to load */}
      {log.image_url && imageError && (
        <div className="mb-4 -mx-5 -mt-5 w-full h-48 bg-slate-100 rounded-t-2xl flex items-center justify-center">
          <div className="text-center text-slate-400">
            <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs">Image unavailable</span>
          </div>
        </div>
      )}
      
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{mealIcon}</span>
          <div>
            <h3 className="font-semibold text-slate-900 text-lg">{log.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs uppercase tracking-wide text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                {log.meal_type || 'meal'}
              </span>
              {log.score && (
                <span className={`text-xs font-semibold ${scoreColor} bg-slate-50 px-2 py-1 rounded-full`}>
                  {log.score}/100 • {scoreLabel}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {log.notes && (
        <div className="mb-3 p-3 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-700 leading-relaxed">{log.notes}</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <div className="text-xs text-slate-500">
          {log.logged_at ? (
            <>
              <span className="font-medium">
                {new Date(log.logged_at).toLocaleDateString([], { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
              <span className="mx-2">•</span>
              <span>
                {new Date(log.logged_at).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </>
          ) : (
            'Not dated'
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(log);
            }}
            className="px-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(log.id);
            }}
            disabled={loading}
            className="px-3 py-1.5 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}