"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Plan = { id: string; label: string; price: number; cadence: string };

type Props = {
  mainPlans: readonly Plan[];
  fallbackPlan: Plan;
  trialDays: number;
  existingPlan: string | null;
  userId: string;
};

export default function PaywallForm({ mainPlans, fallbackPlan, trialDays, existingPlan }: Props) {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<string>(existingPlan ?? mainPlans[0].id);
  const [showFallback, setShowFallback] = useState(existingPlan === fallbackPlan.id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fallbackTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [fallbackTimerMs, setFallbackTimerMs] = useState(0);
  const [wheelResult, setWheelResult] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);

  const allPlans = showFallback ? [...mainPlans, fallbackPlan] : mainPlans;

  const startFallbackTimer = () => {
    if (fallbackTimerRef.current) {
      clearInterval(fallbackTimerRef.current);
    }

    setShowFallback(true);
    setSelectedPlan(fallbackPlan.id);
    setWheelResult(null);
    setSpinning(true);
    setFallbackTimerMs(5 * 60 * 1000);

    setTimeout(() => {
      setWheelResult("gift");
      setSpinning(false);
    }, 1200);

    fallbackTimerRef.current = setInterval(() => {
      setFallbackTimerMs((prev) => {
        const next = Math.max(0, prev - 1000);
        if (next === 0) {
          if (fallbackTimerRef.current) {
            clearInterval(fallbackTimerRef.current);
            fallbackTimerRef.current = null;
          }
          setShowFallback(false);
          setWheelResult(null);
          setSelectedPlan(mainPlans[0].id);
        }
        return next;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current) {
        clearInterval(fallbackTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (showFallback && fallbackTimerMs === 0) {
      startFallbackTimer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showFallback]);

  const formatTimer = (ms: number) => {
    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await fetch("/api/subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: selectedPlan }),
    });

    setLoading(false);

    if (!res.ok) {
      const payload = await res.json().catch(() => null);
      setError(payload?.message ?? "Unable to start your trial. Please try again.");
      return;
    }

    router.replace("/app");
  };

  return (
    <form className="mt-8 space-y-5" onSubmit={submit}>
      <div className="grid gap-4">
        {allPlans.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          const isFallback = plan.id === fallbackPlan.id;
          return (
            <button
              key={plan.id}
              type="button"
              className={`rounded-2xl border-2 px-5 py-5 text-left transition-all shadow-sm hover:shadow-md ${
                isSelected 
                  ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-100" 
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1">
                  <div className="text-lg font-bold text-slate-900">{plan.label}</div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-slate-900">${plan.price}</span>
                    <span className="text-sm text-slate-600">/ {plan.cadence}</span>
                  </div>
                </div>
                {isFallback ? (
                  <span className="rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-xs font-bold text-white shadow-md">
                    🎁 Limited
                  </span>
                ) : (
                  <div
                    className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected 
                        ? "border-blue-500 bg-blue-500" 
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                )}
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {plan.id === "monthly"
                  ? "Perfect for trying out the platform"
                  : isFallback
                    ? "🎉 Exclusive yearly price + bonus gift for deciding now"
                    : "💎 Best value - Save with annual access"}
              </p>
            </button>
          );
        })}
      </div>

      {!showFallback ? (
        <button
          type="button"
          className="w-full rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400 hover:bg-slate-50 transition-all"
          onClick={startFallbackTimer}
        >
          💡 Not ready? Unlock exclusive annual deal
        </button>
      ) : (
        <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 px-5 py-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-amber-900">🎁 Limited Offer Unlocked!</span>
            <span className="rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-mono font-bold text-white shadow-md">
              {formatTimer(fallbackTimerMs)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div
              className={`h-20 w-20 rounded-full border-4 border-amber-400 bg-white flex items-center justify-center text-2xl font-bold shadow-lg transition-transform ${
                spinning ? "animate-spin" : ""
              }`}
            >
              {wheelResult ? "🎁" : "🎯"}
            </div>
            <p className="text-sm text-amber-900 leading-relaxed flex-1">
              <strong>Congratulations!</strong> You've unlocked our best yearly price. Lock it in before the timer expires.
            </p>
          </div>
        </div>
      )}

      {error ? <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="h-14 w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.02]"
      >
        {loading ? "Starting your trial..." : `🚀 Start ${trialDays}-Day Free Trial`}
      </button>

      <p className="text-center text-xs text-slate-500 leading-relaxed">
        💳 No payment required today • Cancel anytime in Settings<br/>
        Your trial ends in {trialDays} days, then ${allPlans.find(p => p.id === selectedPlan)?.price}/{allPlans.find(p => p.id === selectedPlan)?.cadence}
      </p>
    </form>
  );
}
