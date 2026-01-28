"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCheckInStatus, getCurrentHealingScore } from "@/lib/data/check-ins";
import PageHero from "@/components/PageHero";
import StreakCounter from "@/components/dashboard/StreakCounter";
import CountdownTimer from "@/components/dashboard/CountdownTimer";

const SUPPORT_SURFACES = [
  {
    title: "AI guidance",
    copy: "Conversational assistance that can be extended with new prompts.",
  },
  {
    title: "Habit loops",
    copy: "Sequenced routines that align with notifications and schedule settings.",
  },
  {
    title: "Check-ins",
    copy: "Short reflections to keep the healing score calibrated daily.",
  },
  {
    title: "Meal logging",
    copy: "Structured inputs for scans, camera uploads, or quick macros.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [checkInStatus, setCheckInStatus] = useState<any>(null);
  const [healingScore, setHealingScore] = useState(7.0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const currentUser = {
          id: 'demo-user-123',
          email: 'demo@ezcare.com',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        setUser(currentUser);

        const [status, score] = await Promise.all([
          getCheckInStatus(currentUser.id),
          getCurrentHealingScore(currentUser.id),
        ]);

        setCheckInStatus(status);
        setHealingScore(score);
      } catch (error) {
        console.error('Error loading data:', error);
        const mockUser = {
          id: 'demo-user-123',
          email: 'demo@ezcare.com',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(mockUser);
        setCheckInStatus({
          date: new Date().toISOString().split('T')[0],
          morning_completed: false,
          evening_completed: false,
        });
        setHealingScore(7.5);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; 
  }

  const todaySteps = [
    {
      label: "Morning check-in",
      note: "Rate your sleep, mood, and energy to start the day mindfully.",
      completed: checkInStatus?.morning_completed || false,
      href: "/check-in/morning",
    },
    {
      label: "Log today's meals",
      note: "Use quick actions to scan or add snapshots.",
      completed: false, 
      href: "/meal-logs",
    },
    {
      label: "Evening reflection",
      note: "Reflect on your day and set tomorrow's focus.",
      completed: checkInStatus?.evening_completed || false,
      href: "/check-in/evening",
    },
  ];

  const completedSteps = todaySteps.filter(step => step.completed).length;

  return (
    <div className="space-y-5 pb-6">
      <PageHero
        eyebrow="Home"
        title="Daily healing"
        description="Habit loops, check-ins, and AI guidance live here. Extendable without touching auth or billing."
      />

      {/* Dashboard Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Healing Score Card */}
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-50 to-purple-50 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Your Healing Score</h3>
              <p className="text-sm text-slate-600">Based on your daily check-ins and habits</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{healingScore.toFixed(1)}</div>
              <div className="text-sm text-slate-500">out of 10</div>
            </div>
          </div>
          
          <div className="w-full bg-slate-200 rounded-full h-3 mb-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(healingScore / 10) * 100}%` }}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-sm font-semibold text-blue-600">
                {((healingScore / 10) * 100).toFixed(0)}%
              </div>
              <div className="text-xs text-slate-500">Overall</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-green-600">
                {checkInStatus?.morning_completed && checkInStatus?.evening_completed ? '100%' : 
                 checkInStatus?.morning_completed || checkInStatus?.evening_completed ? '50%' : '0%'}
              </div>
              <div className="text-xs text-slate-500">Today</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-purple-600">
                {healingScore >= 8 ? 'Excellent' : healingScore >= 6 ? 'Good' : healingScore >= 4 ? 'Fair' : 'Needs Work'}
              </div>
              <div className="text-xs text-slate-500">Status</div>
            </div>
          </div>
        </section>

        {/* Streak Counter */}
        <StreakCounter userId={user.id} />
      </div>

      {/* Countdown Timer */}
      <CountdownTimer />

      {/* Today's Focus */}
      <section className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-slate-900">Today&apos;s focus</p>
            <p className="text-sm text-slate-600">Complete your daily habits to improve your healing score.</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            {completedSteps}/3 done
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {todaySteps.map((item) => (
            <div
              key={item.label}
              className={`flex items-start gap-3 rounded-xl border p-3 transition-all ${
                item.completed 
                  ? 'border-green-200 bg-green-50/80' 
                  : 'border-slate-200 bg-slate-50/80 hover:border-slate-300'
              }`}
            >
              <span 
                className={`mt-1 h-2.5 w-2.5 rounded-full ${
                  item.completed ? 'bg-green-500' : 'bg-slate-400'
                }`} 
                aria-hidden="true" 
              />
              <div className="flex-1">
                <div className={`text-sm font-semibold ${
                  item.completed ? 'text-green-800' : 'text-slate-900'
                }`}>
                  {item.completed ? '✓ ' : ''}{item.label}
                </div>
                <div className={`text-sm ${
                  item.completed ? 'text-green-700' : 'text-slate-600'
                }`}>
                  {item.note}
                </div>
              </div>
              {!item.completed && (
                <a
                  href={item.href}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors px-3 py-1 rounded-full border border-blue-200 hover:border-blue-300"
                >
                  Start
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">Support surfaces</h2>
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Extensible</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {SUPPORT_SURFACES.map((item) => (
            <div
              key={item.title}
              className="space-y-1.5 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm shadow-slate-900/5 backdrop-blur"
            >
              <div className="text-sm font-semibold text-slate-900">{item.title}</div>
              <p className="text-sm text-slate-600">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}