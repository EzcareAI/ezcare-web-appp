"use client";

import { WeeklyMetrics } from "@/lib/data/analytics";
import { getTrendIcon, getTrendColor, getTrendLabel } from "@/lib/data/analytics";

interface Props {
  currentWeek: WeeklyMetrics;
  trends: {
    healing_score_trend: 'up' | 'down' | 'stable';
    adherence_trend: 'up' | 'down' | 'stable';
    sleep_trend: 'up' | 'down' | 'stable';
    stress_trend: 'up' | 'down' | 'stable';
    energy_trend: 'up' | 'down' | 'stable';
  };
}

export default function MetricsBreakdown({ currentWeek, trends }: Props) {
  const metrics = [
    {
      label: 'Check-in Adherence',
      value: `${currentWeek.adherence_percentage}%`,
      subValue: `${currentWeek.check_ins_completed}/${currentWeek.total_possible_check_ins} completed`,
      trend: trends.adherence_trend,
      icon: '📅',
      color: currentWeek.adherence_percentage >= 80 ? 'text-green-600' : 
             currentWeek.adherence_percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
    },
    {
      label: 'Sleep Quality',
      value: `${currentWeek.average_sleep_quality}/5`,
      subValue: 'Average this week',
      trend: trends.sleep_trend,
      icon: '😴',
      color: currentWeek.average_sleep_quality >= 4 ? 'text-green-600' : 
             currentWeek.average_sleep_quality >= 3 ? 'text-yellow-600' : 'text-red-600'
    },
    {
      label: 'Stress Level',
      value: `${currentWeek.average_stress_level}/5`,
      subValue: 'Lower is better',
      trend: trends.stress_trend,
      icon: '🧘',
      color: currentWeek.average_stress_level <= 2 ? 'text-green-600' : 
             currentWeek.average_stress_level <= 3.5 ? 'text-yellow-600' : 'text-red-600'
    },
    {
      label: 'Energy Level',
      value: `${currentWeek.average_energy_level}/5`,
      subValue: 'Average this week',
      trend: trends.energy_trend,
      icon: '⚡',
      color: currentWeek.average_energy_level >= 4 ? 'text-green-600' : 
             currentWeek.average_energy_level >= 3 ? 'text-yellow-600' : 'text-red-600'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm shadow-slate-900/5 backdrop-blur">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Health Metrics</h3>
          <p className="text-sm text-slate-600">Detailed breakdown of your wellness indicators</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="p-4 rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{metric.icon}</span>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">{metric.label}</h4>
                  <p className="text-xs text-slate-500">{metric.subValue}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-xl font-bold ${metric.color}`}>
                  {metric.value}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`text-sm ${getTrendColor(metric.trend)}`}>
                  {getTrendIcon(metric.trend)}
                </span>
                <span className={`text-xs font-medium ${getTrendColor(metric.trend)}`}>
                  {getTrendLabel(metric.trend)}
                </span>
              </div>
              
              {/* Progress bar for visual representation */}
              <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    metric.color.includes('green') ? 'bg-green-500' :
                    metric.color.includes('yellow') ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ 
                    width: `${
                      metric.label === 'Check-in Adherence' ? currentWeek.adherence_percentage :
                      metric.label === 'Stress Level' ? (5 - currentWeek.average_stress_level) * 20 : // Invert for stress
                      metric.label === 'Sleep Quality' ? currentWeek.average_sleep_quality * 20 :
                      currentWeek.average_energy_level * 20
                    }%` 
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Weekly summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
        <h4 className="font-semibold text-slate-900 text-sm mb-2">Weekly Summary</h4>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-slate-600">Best Metric:</span>
            <span className="ml-2 font-medium text-slate-900">
              {metrics.reduce((best, current) => 
                (current.trend === 'up' && best.trend !== 'up') || 
                (current.trend === 'up' && current.value > best.value) ? current : best
              ).label}
            </span>
          </div>
          <div>
            <span className="text-slate-600">Focus Area:</span>
            <span className="ml-2 font-medium text-slate-900">
              {metrics.find(m => m.trend === 'down')?.label || 'Keep up the great work!'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}