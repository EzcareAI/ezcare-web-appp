export interface HealingScoreFactors {
  sleep_quality: number;
  energy_level: number;
  mood_level: number;
  stress_level: number;
  meal_satisfaction: number;
}

export interface HealingScoreResult {
  score: number; // 0-10
  percentage: number; // 0-100
  color: string;
  label: string;
  trend: 'improving' | 'stable' | 'declining';
  factors: HealingScoreFactors;
}

export function calculateHealingScore(factors: Partial<HealingScoreFactors>): number {
  const weights = {
    sleep_quality: 0.25,
    energy_level: 0.20,
    mood_level: 0.20,
    stress_level: 0.20,
    meal_satisfaction: 0.15
  };

  let totalScore = 0;
  let totalWeight = 0;

  if (factors.sleep_quality) {
    totalScore += (factors.sleep_quality / 5) * 10 * weights.sleep_quality;
    totalWeight += weights.sleep_quality;
  }

  if (factors.energy_level) {
    totalScore += (factors.energy_level / 5) * 10 * weights.energy_level;
    totalWeight += weights.energy_level;
  }

  if (factors.mood_level) {
    totalScore += (factors.mood_level / 5) * 10 * weights.mood_level;
    totalWeight += weights.mood_level;
  }

  if (factors.stress_level) {
    const invertedStress = 6 - factors.stress_level;
    totalScore += (invertedStress / 5) * 10 * weights.stress_level;
    totalWeight += weights.stress_level;
  }

  if (factors.meal_satisfaction) {
    totalScore += (factors.meal_satisfaction / 5) * 10 * weights.meal_satisfaction;
    totalWeight += weights.meal_satisfaction;
  }

  if (totalWeight === 0) return 0;
  return totalScore / totalWeight;
}

export function getScoreColor(score: number): string {
  if (score >= 8.0) return 'text-green-600';
  if (score >= 6.0) return 'text-blue-600';
  if (score >= 4.0) return 'text-yellow-600';
  if (score >= 2.0) return 'text-orange-600';
  return 'text-red-600';
}

export function getScoreBgColor(score: number): string {
  if (score >= 8.0) return 'bg-green-100';
  if (score >= 6.0) return 'bg-blue-100';
  if (score >= 4.0) return 'bg-yellow-100';
  if (score >= 2.0) return 'bg-orange-100';
  return 'bg-red-100';
}

export function getScoreLabel(score: number): string {
  if (score >= 8.0) return 'Excellent';
  if (score >= 6.0) return 'Good';
  if (score >= 4.0) return 'Fair';
  if (score >= 2.0) return 'Poor';
  return 'Critical';
}

export function calculateTrend(currentScore: number, previousScore?: number): 'improving' | 'stable' | 'declining' {
  if (!previousScore) return 'stable';
  
  const diff = currentScore - previousScore;
  
  if (diff >= 0.5) return 'improving';
  if (diff <= -0.5) return 'declining';
  return 'stable';
}

export function getHealingScoreResult(
  factors: Partial<HealingScoreFactors>,
  previousScore?: number
): HealingScoreResult {
  const score = calculateHealingScore(factors);
  const percentage = Math.round((score / 10) * 100);
  
  return {
    score: Math.round(score * 10) / 10,
    percentage,
    color: getScoreColor(score),
    label: getScoreLabel(score),
    trend: calculateTrend(score, previousScore),
    factors: {
      sleep_quality: factors.sleep_quality || 0,
      energy_level: factors.energy_level || 0,
      mood_level: factors.mood_level || 0,
      stress_level: factors.stress_level || 0,
      meal_satisfaction: factors.meal_satisfaction || 0,
    }
  };
}

export function getTrendIcon(trend: 'improving' | 'stable' | 'declining'): string {
  if (trend === 'improving') return '📈';
  if (trend === 'declining') return '📉';
  return '➡️';
}

export function getTrendColor(trend: 'improving' | 'stable' | 'declining'): string {
  if (trend === 'improving') return 'text-green-600';
  if (trend === 'declining') return 'text-red-600';
  return 'text-slate-600';
}
