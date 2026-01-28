import type { CheckIn, MorningCheckInData, EveningCheckInData, CheckInStatus } from "@/lib/types/check-ins";
import { calculateHealingScore, type HealingScoreFactors } from "@/lib/utils/healing-score";

export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

function getMockCheckInStatus(date: string): CheckInStatus {
  return {
    date,
    morning_completed: true,
    evening_completed: false,
    morning_check_in: {
      id: 'mock-morning-1',
      user_id: 'demo-user',
      check_in_type: 'morning',
      check_in_date: date,
      mood_level: 4,
      energy_level: 3,
      sleep_quality: 4,
      healing_score_impact: 0.5,
      completed_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    },
  };
}

export async function getCheckInStatus(_userId: string, date: string = getTodayDate()): Promise<CheckInStatus> {
  try {
    const res = await fetch(`/api/checkins?date=${encodeURIComponent(date)}`, { cache: "no-store" });
    if (!res.ok) {
      console.warn(`Check-in API returned ${res.status}, using mock data`);
      return getMockCheckInStatus(date);
    }
    const payload = await res.json();

    return {
      date: payload.date,
      morning_completed: payload.morning_completed,
      evening_completed: payload.evening_completed,
      morning_check_in: payload.morning_check_in || undefined,
      evening_check_in: payload.evening_check_in || undefined,
    };
  } catch (error) {
    console.warn('Check-in API unavailable, using mock data:', error);
    return getMockCheckInStatus(date);
  }
}

export async function saveMorningCheckIn(_userId: string, data: MorningCheckInData, date: string = getTodayDate()): Promise<CheckIn | null> {
  try {
    const res = await fetch("/api/checkins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "morning", date, payload: data }),
    });

    if (!res.ok) {
      console.error("Error saving morning check-in:", await res.text());
      return null;
    }

    return {
      id: "",
      user_id: "",
      check_in_type: "morning",
      check_in_date: date,
      ...data,
      healing_score_impact: calculateMorningScoreImpact(data),
      completed_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error in saveMorningCheckIn:', error);
    return null;
  }
}

export async function saveEveningCheckIn(_userId: string, data: EveningCheckInData, date: string = getTodayDate()): Promise<CheckIn | null> {
  try {
    const res = await fetch("/api/checkins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "evening", date, payload: data }),
    });

    if (!res.ok) {
      console.error("Error saving evening check-in:", await res.text());
      return null;
    }

    return {
      id: "",
      user_id: "",
      check_in_type: "evening",
      check_in_date: date,
      ...data,
      healing_score_impact: calculateEveningScoreImpact(data),
      completed_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error in saveEveningCheckIn:', error);
    return null;
  }
}

function calculateMorningScoreImpact(data: MorningCheckInData): number {
  const factors: Partial<HealingScoreFactors> = {
    mood_level: data.mood_level,
    energy_level: data.energy_level,
    sleep_quality: data.sleep_quality,
  };
  
  return calculateHealingScore(factors);
}

function calculateEveningScoreImpact(data: EveningCheckInData): number {
  const factors: Partial<HealingScoreFactors> = {
    stress_level: data.stress_level,
    meal_satisfaction: data.meal_satisfaction,
  };
  
  return calculateHealingScore(factors);
}

export async function getCurrentHealingScore(userId: string): Promise<number> {
  try {
    const today = getTodayDate();
    const status = await getCheckInStatus(userId, today);
    
    const factors: Partial<HealingScoreFactors> = {};
    
    if (status.morning_check_in) {
      factors.mood_level = status.morning_check_in.mood_level || undefined;
      factors.energy_level = status.morning_check_in.energy_level || undefined;
      factors.sleep_quality = status.morning_check_in.sleep_quality || undefined;
    }
    
    if (status.evening_check_in) {
      factors.stress_level = status.evening_check_in.stress_level || undefined;
      factors.meal_satisfaction = status.evening_check_in.meal_satisfaction || undefined;
    }
    
    const score = calculateHealingScore(factors);
    
    if (!status.morning_completed && !status.evening_completed) {
      return 5.0;
    }
    
    return Math.min(10, Math.max(0, score));
  } catch (error) {
    console.error('Error calculating healing score:', error);
    return 5.0; 
  }
}
