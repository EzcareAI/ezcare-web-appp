"use client";

import { useEffect, useState } from "react";
import { getStreakData, updateStreakData, type StreakData } from "@/lib/data/streaks";

interface Props {
  userId: string;
}

export default function StreakCounter({ userId }: Props) {
  const [streakData, setStreakData] = useState<StreakData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStreakData() {
      try {
        const data = await updateStreakData(userId);
        setStreakData(data);
      } catch (error) {
        console.error('Error loading streak data:', error);
        setStreakData({
          current_streak: 0,
          longest_streak: 0,
          last_check_in_date: '',
          total_check_ins: 0,
        });
      } finally {
        setLoading(false);
      }
    }

    loadStreakData();
  }, [userId]);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div className="animate-pulse">
          <div className="h-4 bg-slate-200 rounded w-20 mb-2"></div>
          <div className="h-8 bg-slate-200 rounded w-16"></div>
        </div>
      </div>
    );
  }

  if (!streakData) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-orange-50 to-red-50 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Daily Streak</h3>
          <p className="text-sm text-slate-600">Consecutive days with check-ins</p>
        </div>
        <div className="text-4xl">🔥</div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">
            {streakData.current_streak}
          </div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">
            Current
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-red-600">
            {streakData.longest_streak}
          </div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">
            Best
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-600">
            {streakData.total_check_ins}
          </div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">
            Total
          </div>
        </div>
      </div>
      
      {streakData.current_streak > 0 && (
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-1 bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
            <span>🎯</span>
            <span>Keep it up! You're on fire!</span>
          </div>
        </div>
      )}
      
      {streakData.current_streak === 0 && (
        <div className="mt-4 text-center">
          <div className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm">
            <span>💪</span>
            <span>Start your streak today!</span>
          </div>
        </div>
      )}
    </div>
  );
}