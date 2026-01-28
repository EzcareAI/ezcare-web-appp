"use client";

import { useEffect, useState } from "react";
import { getNextCheckInCountdown, getCheckInWindowStatus, formatCountdownTime, type CountdownData } from "@/lib/utils/countdown";

export default function CountdownTimer() {
  const [countdownData, setCountdownData] = useState<CountdownData | null>(null);
  const [windowStatus, setWindowStatus] = useState<any>(null);

  useEffect(() => {
    function updateCountdown() {
      const countdown = getNextCheckInCountdown();
      const window = getCheckInWindowStatus();
      setCountdownData(countdown);
      setWindowStatus(window);
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!countdownData || !windowStatus) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div className="animate-pulse">
          <div className="h-4 bg-slate-200 rounded w-24 mb-2"></div>
          <div className="h-8 bg-slate-200 rounded w-20"></div>
        </div>
      </div>
    );
  }

  const isInWindow = windowStatus.is_in_window;
  const nextCheckIn = countdownData.next_check_in_type;
  const timeRemaining = formatCountdownTime(countdownData.hours_remaining, countdownData.minutes_remaining);

  return (
    <div className={`rounded-2xl border p-6 shadow-sm shadow-slate-900/5 backdrop-blur ${
      isInWindow 
        ? 'border-green-200 bg-gradient-to-r from-green-50 to-emerald-50' 
        : 'border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {isInWindow ? 'Check-in Window Open' : 'Next Check-in'}
          </h3>
          <p className="text-sm text-slate-600">
            {isInWindow 
              ? `${windowStatus.current_window} window closes in ${windowStatus.window_ends_in}`
              : `${nextCheckIn} check-in in ${timeRemaining}`
            }
          </p>
        </div>
        <div className="text-3xl">
          {isInWindow ? '✅' : nextCheckIn === 'morning' ? '🌅' : '🌙'}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${
            isInWindow ? 'bg-green-500 animate-pulse' : 'bg-blue-500'
          }`}></div>
          <span className={`text-sm font-medium ${
            isInWindow ? 'text-green-700' : 'text-blue-700'
          }`}>
            {isInWindow ? 'Available now' : 'Upcoming'}
          </span>
        </div>
        
        <div className="text-right">
          <div className={`text-2xl font-bold ${
            isInWindow ? 'text-green-600' : 'text-blue-600'
          }`}>
            {isInWindow ? windowStatus.window_ends_in : timeRemaining}
          </div>
          <div className="text-xs text-slate-500 uppercase tracking-wide">
            {isInWindow ? 'remaining' : 'until open'}
          </div>
        </div>
      </div>
      
      {isInWindow && (
        <div className="mt-4">
          <a
            href={`/check-in/${windowStatus.current_window}`}
            className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <span>Complete {windowStatus.current_window} check-in</span>
            <span>→</span>
          </a>
        </div>
      )}
    </div>
  );
}