"use client";

import { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
import ProgressChart from "@/components/progress/ProgressChart";
import MetricsBreakdown from "@/components/progress/MetricsBreakdown";
import InsightsPanel from "@/components/progress/InsightsPanel";
import BMICard from "@/components/progress/BMICard";
import ReportAccess from "@/components/progress/ReportAccess";
import { getProgressData, type ProgressData } from "@/lib/data/analytics";

export default function ProgressPage() {
  const [progressData, setProgressData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProgressData() {
      try {
        const mockUserId = 'demo-user-123';
        const data = await getProgressData(mockUserId);
        setProgressData(data);
      } catch (error) {
        console.error('Error loading progress data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadProgressData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading progress...</div>
      </div>
    );
  }

  if (!progressData) {
    return (
      <div className="space-y-5 pb-6">
        <PageHero
          eyebrow="Progress"
          title="Healing score"
          description="Unable to load progress data. Please try again."
        />
      </div>
    );
  }

  const { current_week, previous_weeks, trends, insights } = progressData;
  const previousWeekScore = previous_weeks.length > 0 ? previous_weeks[previous_weeks.length - 1].healing_score : undefined;

  return (
    <div className="space-y-6 pb-6">
      <PageHero
        eyebrow="Progress"
        title="Healing Analytics"
        description="Track your wellness journey with detailed insights and personalized recommendations."
      />

      {/* Top Row - BMI and Report */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BMICard />
        <ReportAccess />
      </div>

      {/* Main Chart */}
      <ProgressChart data={previous_weeks} currentWeek={current_week} />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Metrics */}
        <div className="lg:col-span-2">
          <MetricsBreakdown currentWeek={current_week} trends={trends} />
        </div>
        
        {/* Right Column - Insights */}
        <div className="lg:col-span-1">
          <InsightsPanel 
            insights={insights} 
            currentScore={current_week.healing_score}
            previousScore={previousWeekScore}
          />
        </div>
      </div>

      {/* Weekly History */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Weekly History</h3>
            <p className="text-sm text-slate-600">Your progress over the past weeks</p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Last {previous_weeks.length} weeks
          </span>
        </div>
        
        <div className="space-y-3">
          {previous_weeks.slice(-5).reverse().map((week, index) => (
            <div key={week.week_start} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {week.healing_score.toFixed(1)}
                </div>
                <div>
                  <div className="font-medium text-slate-900">
                    Week of {new Date(week.week_start).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-slate-600">
                    {week.check_ins_completed}/{week.total_possible_check_ins} check-ins • {week.adherence_percentage}% adherence
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-slate-500">Sleep:</span>
                  <span className="font-medium">{week.average_sleep_quality}/5</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-slate-500">Energy:</span>
                  <span className="font-medium">{week.average_energy_level}/5</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {previous_weeks.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            <div className="text-4xl mb-2">📊</div>
            <p>Complete more check-ins to see your progress history</p>
          </div>
        )}
      </div>
    </div>
  );
}
