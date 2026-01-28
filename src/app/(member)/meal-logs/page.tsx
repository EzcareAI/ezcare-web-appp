"use client";

import { useEffect, useState } from "react";
import MealLogsClient from "@/components/MealLogsClient";
import MealStats from "@/components/meals/MealStats";
import { calculateMealStats } from "@/lib/data/meal-analytics";
import PageHero from "@/components/PageHero";
import type { Database } from "@/lib/supabase/types";

type MealLog = Database["public"]["Tables"]["meal_logs"]["Row"];

export default function MealLogsPage() {
  const [logs, setLogs] = useState<MealLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMealLogs() {
      try {
        const res = await fetch("/api/meal-logs", { cache: "no-store" });
        if (res.ok) {
          const payload = await res.json();
          setLogs(payload.data ?? []);
        } else {
          // Fallback to mock data
          const mockLogs: MealLog[] = [
            {
              id: '1',
              user_id: 'demo-user-123',
              title: 'Healthy Breakfast',
              notes: 'Oatmeal with fruits and nuts',
              meal_type: 'breakfast',
              score: 85,
              image_url: null,
              image_path: null,
              logged_at: new Date().toISOString(),
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
            {
              id: '2',
              user_id: 'demo-user-123',
              title: 'Lunch Salad',
              notes: 'Mixed greens with chicken',
              meal_type: 'lunch',
              score: 90,
              image_url: null,
              image_path: null,
              logged_at: new Date(Date.now() - 3600000).toISOString(),
              created_at: new Date(Date.now() - 3600000).toISOString(),
              updated_at: new Date(Date.now() - 3600000).toISOString(),
            },
            {
              id: '3',
              user_id: 'demo-user-123',
              title: 'Grilled Salmon Dinner',
              notes: 'With roasted vegetables and quinoa',
              meal_type: 'dinner',
              score: 95,
              image_url: null,
              image_path: null,
              logged_at: new Date(Date.now() - 86400000).toISOString(),
              created_at: new Date(Date.now() - 86400000).toISOString(),
              updated_at: new Date(Date.now() - 86400000).toISOString(),
            },
          ];
          setLogs(mockLogs);
        }
      } catch (error) {
        console.error('Error loading meal logs:', error);
      } finally {
        setLoading(false);
      }
    }

    loadMealLogs();
  }, []);

  const stats = calculateMealStats(logs);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading meal logs...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16">
      <PageHero
        eyebrow="Nutrition"
        title="Meal Logs"
        description="Track your meals and nutrition to improve your healing score."
      />

      {/* Meal Statistics */}
      <MealStats stats={stats} />

      {/* Meal Logs CRUD */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Log Your Meals</h2>
        <MealLogsClient initialLogs={logs} />
      </div>
    </div>
  );
}
