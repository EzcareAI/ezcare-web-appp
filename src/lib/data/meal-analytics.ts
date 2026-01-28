import type { Database } from "@/lib/supabase/types";

type MealLog = Database["public"]["Tables"]["meal_logs"]["Row"];

export interface MealStats {
  total_meals: number;
  meals_this_week: number;
  average_score: number;
  most_common_meal_type: string;
  meal_type_breakdown: {
    breakfast: number;
    lunch: number;
    dinner: number;
    snack: number;
    balanced: number;
  };
  recent_trend: 'improving' | 'declining' | 'stable';
}

export function calculateMealStats(logs: MealLog[]): MealStats {
  if (logs.length === 0) {
    return {
      total_meals: 0,
      meals_this_week: 0,
      average_score: 0,
      most_common_meal_type: 'balanced',
      meal_type_breakdown: {
        breakfast: 0,
        lunch: 0,
        dinner: 0,
        snack: 0,
        balanced: 0,
      },
      recent_trend: 'stable',
    };
  }

  // Calculate total meals
  const total_meals = logs.length;

  // Calculate meals this week
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const meals_this_week = logs.filter(log => 
    log.logged_at && new Date(log.logged_at) >= oneWeekAgo
  ).length;

  // Calculate average score
  const logsWithScore = logs.filter(log => log.score !== null && log.score !== undefined);
  const average_score = logsWithScore.length > 0
    ? logsWithScore.reduce((sum, log) => sum + (log.score || 0), 0) / logsWithScore.length
    : 0;

  // Calculate meal type breakdown
  const meal_type_breakdown = {
    breakfast: 0,
    lunch: 0,
    dinner: 0,
    snack: 0,
    balanced: 0,
  };

  logs.forEach(log => {
    const type = log.meal_type as keyof typeof meal_type_breakdown;
    if (type && type in meal_type_breakdown) {
      meal_type_breakdown[type]++;
    }
  });

  // Find most common meal type
  const most_common_meal_type = Object.entries(meal_type_breakdown)
    .reduce((a, b) => a[1] > b[1] ? a : b)[0];

  // Calculate recent trend (last 3 meals vs previous 3 meals)
  let recent_trend: 'improving' | 'declining' | 'stable' = 'stable';
  if (logsWithScore.length >= 6) {
    const sortedLogs = [...logsWithScore].sort((a, b) => 
      new Date(b.logged_at || 0).getTime() - new Date(a.logged_at || 0).getTime()
    );
    const recentAvg = sortedLogs.slice(0, 3).reduce((sum, log) => sum + (log.score || 0), 0) / 3;
    const previousAvg = sortedLogs.slice(3, 6).reduce((sum, log) => sum + (log.score || 0), 0) / 3;
    
    if (recentAvg > previousAvg + 5) recent_trend = 'improving';
    else if (recentAvg < previousAvg - 5) recent_trend = 'declining';
  }

  return {
    total_meals,
    meals_this_week,
    average_score: Math.round(average_score),
    most_common_meal_type,
    meal_type_breakdown,
    recent_trend,
  };
}

export function getMealTypeIcon(mealType: string): string {
  const icons: Record<string, string> = {
    breakfast: '🌅',
    lunch: '☀️',
    dinner: '🌙',
    snack: '🍎',
    balanced: '🥗',
  };
  return icons[mealType] || '🍽️';
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-blue-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-red-600';
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Improvement';
}