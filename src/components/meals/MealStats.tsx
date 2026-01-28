"use client";

import { MealStats as MealStatsType, getMealTypeIcon } from "@/lib/data/meal-analytics";

interface Props {
  stats: MealStatsType;
}

export default function MealStats({ stats }: Props) {
  const trendIcon = stats.recent_trend === 'improving' ? '📈' : 
                    stats.recent_trend === 'declining' ? '📉' : '➡️';
  const trendColor = stats.recent_trend === 'improving' ? 'text-green-600' : 
                     stats.recent_trend === 'declining' ? 'text-red-600' : 'text-slate-600';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Meals */}
      <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl">🍽️</span>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">{stats.total_meals}</div>
            <div className="text-xs text-blue-700 uppercase tracking-wide">Total Meals</div>
          </div>
        </div>
        <p className="text-sm text-blue-700 mt-2">
          All time meal logs
        </p>
      </div>

      {/* This Week */}
      <div className="bg-linear-to-br from-green-50 to-green-100 rounded-2xl border border-green-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl">📅</span>
          <div className="text-right">
            <div className="text-3xl font-bold text-green-600">{stats.meals_this_week}</div>
            <div className="text-xs text-green-700 uppercase tracking-wide">This Week</div>
          </div>
        </div>
        <p className="text-sm text-green-700 mt-2">
          Meals logged in last 7 days
        </p>
      </div>

      {/* Average Score */}
      <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl">⭐</span>
          <div className="text-right">
            <div className="text-3xl font-bold text-purple-600">{stats.average_score}</div>
            <div className="text-xs text-purple-700 uppercase tracking-wide">Avg Score</div>
          </div>
        </div>
        <p className="text-sm text-purple-700 mt-2">
          {stats.average_score >= 80 ? 'Excellent nutrition!' : 
           stats.average_score >= 60 ? 'Good choices!' : 
           'Room for improvement'}
        </p>
      </div>

      {/* Recent Trend */}
      <div className="bg-linear-to-br from-orange-50 to-orange-100 rounded-2xl border border-orange-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl">{trendIcon}</span>
          <div className="text-right">
            <div className={`text-2xl font-bold ${trendColor}`}>
              {stats.recent_trend.charAt(0).toUpperCase() + stats.recent_trend.slice(1)}
            </div>
            <div className="text-xs text-orange-700 uppercase tracking-wide">Trend</div>
          </div>
        </div>
        <p className="text-sm text-orange-700 mt-2">
          Based on recent meals
        </p>
      </div>

      {/* Meal Type Breakdown */}
      <div className="md:col-span-2 lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Meal Type Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(stats.meal_type_breakdown).map(([type, count]) => (
            <div key={type} className="text-center p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-3xl mb-2">{getMealTypeIcon(type)}</div>
              <div className="text-2xl font-bold text-slate-900">{count}</div>
              <div className="text-xs text-slate-600 uppercase tracking-wide mt-1">
                {type}
              </div>
              {stats.total_meals > 0 && (
                <div className="text-xs text-slate-500 mt-1">
                  {Math.round((count / stats.total_meals) * 100)}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}