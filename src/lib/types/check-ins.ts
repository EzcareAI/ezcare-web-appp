export type CheckInType = 'morning' | 'evening';

export interface CheckIn {
  id: string;
  user_id: string;
  check_in_type: CheckInType;
  check_in_date: string; 
  
  // Morning check-in fields
  mood_level?: number;
  energy_level?: number; 
  sleep_quality?: number; 
  daily_goals?: string[];
  
  // Evening check-in fields
  day_reflection?: string;
  stress_level?: number; 
  meal_satisfaction?: number; 
  tomorrow_focus?: string;
  
  // Metadata
  healing_score_impact?: number;
  completed_at: string;
  created_at: string;
  updated_at?: string;
}

export interface MorningCheckInData {
  mood_level: number;
  energy_level: number;
  sleep_quality: number;
  daily_goals: string[];
}

export interface EveningCheckInData {
  day_reflection: string;
  stress_level: number;
  meal_satisfaction: number;
  tomorrow_focus: string;
}

export interface HealingScore {
  id: string;
  user_id: string;
  score: number; 
  score_date: string; 
  factors?: {
    sleep?: number;
    mood?: number;
    energy?: number;
    stress?: number;
    meals?: number;
    consistency?: number;
  };
  created_at: string;
  updated_at?: string;
}

export interface CheckInStatus {
  date: string;
  morning_completed: boolean;
  evening_completed: boolean;
  morning_check_in?: CheckIn;
  evening_check_in?: CheckIn;
}