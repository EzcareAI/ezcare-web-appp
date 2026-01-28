export interface WeeklyMetrics {
  week_start: string;
  healing_score: number;
  check_ins_completed: number;
  total_possible_check_ins: number;
  adherence_percentage: number;
  average_sleep_quality: number;
  average_stress_level: number;
  average_energy_level: number;
  average_mood: number;
}

export interface ProgressData {
  current_week: WeeklyMetrics;
  previous_weeks: WeeklyMetrics[];
  trends: {
    healing_score_trend: 'up' | 'down' | 'stable';
    adherence_trend: 'up' | 'down' | 'stable';
    sleep_trend: 'up' | 'down' | 'stable';
    stress_trend: 'up' | 'down' | 'stable';
    energy_trend: 'up' | 'down' | 'stable';
  };
  insights: string[];
}

const mockProgressData: Record<string, ProgressData> = {};

export async function getProgressData(userId: string): Promise<ProgressData> {
  if (!mockProgressData[userId]) {
    const weeks: WeeklyMetrics[] = [];
    const today = new Date();
    
    for (let i = 7; i >= 0; i--) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - (i * 7));
      weekStart.setHours(0, 0, 0, 0);
      
      const baseScore = 6.0 + (Math.random() * 2);
      const progression = (7 - i) * 0.15; 
      const variance = (Math.random() - 0.5) * 0.6; 
      
      const healingScore = Math.min(10, Math.max(1, baseScore + progression + variance));
      const checkInsCompleted = Math.floor(10 + Math.random() * 4); 
      const totalPossible = 14; 
      
      weeks.push({
        week_start: weekStart.toISOString().split('T')[0],
        healing_score: Number(healingScore.toFixed(1)),
        check_ins_completed: checkInsCompleted,
        total_possible_check_ins: totalPossible,
        adherence_percentage: Math.round((checkInsCompleted / totalPossible) * 100),
        average_sleep_quality: Number((3.0 + Math.random() * 2).toFixed(1)), 
        average_stress_level: Number((2.0 + Math.random() * 2).toFixed(1)), 
        average_energy_level: Number((3.0 + Math.random() * 2).toFixed(1)), 
        average_mood: Number((3.5 + Math.random() * 1.5).toFixed(1)), 
      });
    }
    
    const currentWeek = weeks[weeks.length - 1];
    const previousWeeks = weeks.slice(0, -1);
    
    const lastTwoWeeks = weeks.slice(-2);
    const trends = {
      healing_score_trend: getTrend(lastTwoWeeks.map(w => w.healing_score)),
      adherence_trend: getTrend(lastTwoWeeks.map(w => w.adherence_percentage)),
      sleep_trend: getTrend(lastTwoWeeks.map(w => w.average_sleep_quality)),
      stress_trend: getTrend(lastTwoWeeks.map(w => w.average_stress_level), true), 
      energy_trend: getTrend(lastTwoWeeks.map(w => w.average_energy_level)),
    };
    
    const insights = generateInsights(currentWeek, previousWeeks, trends);
    
    mockProgressData[userId] = {
      current_week: currentWeek,
      previous_weeks: previousWeeks,
      trends,
      insights,
    };
  }
  
  return mockProgressData[userId];
}

function getTrend(values: number[], lowerIsBetter = false): 'up' | 'down' | 'stable' {
  if (values.length < 2) return 'stable';
  
  const [prev, current] = values.slice(-2);
  const diff = current - prev;
  const threshold = 0.1;
  
  if (Math.abs(diff) < threshold) return 'stable';
  
  if (lowerIsBetter) {
    return diff < 0 ? 'up' : 'down';
  } else {
    return diff > 0 ? 'up' : 'down';
  }
}

function generateInsights(current: WeeklyMetrics, previous: WeeklyMetrics[], trends: any): string[] {
  const insights: string[] = [];
  
  if (trends.healing_score_trend === 'up') {
    insights.push(`🎉 Your healing score improved this week! Keep up the great work.`);
  } else if (trends.healing_score_trend === 'down') {
    insights.push(`💪 Your healing score dipped slightly. Focus on consistent check-ins to get back on track.`);
  }
  
  if (current.adherence_percentage >= 90) {
    insights.push(`⭐ Excellent consistency! You completed ${current.adherence_percentage}% of your check-ins.`);
  } else if (current.adherence_percentage < 70) {
    insights.push(`📅 Try to improve consistency. Aim for at least 2 check-ins per day for better insights.`);
  }
  
  if (current.average_sleep_quality >= 4.0) {
    insights.push(`😴 Great sleep quality this week! Your average was ${current.average_sleep_quality}/5.`);
  } else if (current.average_sleep_quality < 3.0) {
    insights.push(`🌙 Consider focusing on sleep hygiene. Better sleep can improve your overall healing score.`);
  }
  
  if (trends.stress_trend === 'up') {
    insights.push(`🧘 Your stress levels are improving! Keep practicing stress management techniques.`);
  } else if (current.average_stress_level >= 4.0) {
    insights.push(`🌱 High stress detected. Try meditation, deep breathing, or light exercise to help manage stress.`);
  }
  
  if (trends.energy_trend === 'up') {
    insights.push(`⚡ Your energy levels are trending upward! Your healthy habits are paying off.`);
  }
  
  return insights.slice(0, 3);
}

export function getScoreColor(score: number): string {
  if (score >= 8) return 'text-green-600';
  if (score >= 6) return 'text-blue-600';
  if (score >= 4) return 'text-yellow-600';
  return 'text-red-600';
}

export function getScoreLabel(score: number): string {
  if (score >= 8) return 'Excellent';
  if (score >= 6) return 'Good';
  if (score >= 4) return 'Fair';
  return 'Needs Work';
}

export function getTrendIcon(trend: 'up' | 'down' | 'stable'): string {
  switch (trend) {
    case 'up': return '📈';
    case 'down': return '📉';
    case 'stable': return '➡️';
  }
}

export function getTrendColor(trend: 'up' | 'down' | 'stable'): string {
  switch (trend) {
    case 'up': return 'text-green-600';
    case 'down': return 'text-red-600';
    case 'stable': return 'text-slate-600';
  }
}

export function getTrendLabel(trend: 'up' | 'down' | 'stable'): string {
  switch (trend) {
    case 'up': return 'Improving';
    case 'down': return 'Declining';
    case 'stable': return 'Stable';
  }
}