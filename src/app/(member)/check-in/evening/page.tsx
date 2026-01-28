"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCheckInStatus } from "@/lib/data/check-ins";
import EveningCheckIn from "@/components/check-ins/EveningCheckIn";
import PageHero from "@/components/PageHero";
import type { CheckInStatus } from "@/lib/types/check-ins";

export default function EveningCheckInPage() {
  const router = useRouter();
  const [checkInStatus, setCheckInStatus] = useState<CheckInStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const status = await getCheckInStatus("");
        setCheckInStatus(status);
      } catch (error) {
        console.error('Error loading data:', error);
        router.replace("/sign-in");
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

  if (checkInStatus?.evening_completed) {
    return (
      <div className="space-y-5 pb-6">
        <PageHero
          eyebrow="Evening Check-in"
          title="Already completed!"
          description="You've already completed your evening check-in for today."
        />
        
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">
            Evening check-in complete
          </h3>
          <p className="text-slate-600 mb-6">
            Perfect! You've reflected on your day. Rest well and see you tomorrow morning.
          </p>
          <a
            href="/app"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-6">
      <EveningCheckIn
        onComplete={() =>
          setCheckInStatus((prev) =>
            prev
              ? { ...prev, evening_completed: true }
              : { date: new Date().toISOString(), morning_completed: false, evening_completed: true }
          )
        }
      />
    </div>
  );
}
