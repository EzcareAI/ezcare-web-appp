export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          full_name: string | null;
          timezone: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          full_name?: string | null;
          timezone?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          full_name?: string | null;
          timezone?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          plan: string;
          status: string;
          price: number | null;
          currency: string | null;
          trial_ends_at: string | null;
          renewal_date: string | null;
          metadata: any | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          plan: string;
          status: string;
          price?: number | null;
          currency?: string | null;
          trial_ends_at?: string | null;
          renewal_date?: string | null;
          metadata?: any | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          plan?: string;
          status?: string;
          price?: number | null;
          currency?: string | null;
          trial_ends_at?: string | null;
          renewal_date?: string | null;
          metadata?: any | null;
          created_at?: string;
          updated_at?: string | null;
        };
      };
      meal_logs: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          notes: string | null;
          meal_type: string | null;
          score: number | null;
          logged_at: string;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          notes?: string | null;
          meal_type?: string | null;
          score?: number | null;
          logged_at?: string;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          notes?: string | null;
          meal_type?: string | null;
          score?: number | null;
          logged_at?: string;
          created_at?: string;
          updated_at?: string | null;
        };
      };
      notification_settings: {
        Row: {
          id: string;
          user_id: string;
          morning_time: string | null;
          evening_time: string | null;
          timezone: string | null;
          enabled: boolean | null;
          next_morning_at: string | null;
          next_evening_at: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          morning_time?: string | null;
          evening_time?: string | null;
          timezone?: string | null;
          enabled?: boolean | null;
          next_morning_at?: string | null;
          next_evening_at?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          morning_time?: string | null;
          evening_time?: string | null;
          timezone?: string | null;
          enabled?: boolean | null;
          next_morning_at?: string | null;
          next_evening_at?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
      };
      check_ins: {
        Row: {
          id: string;
          user_id: string;
          check_in_type: 'morning' | 'evening';
          check_in_date: string;
          mood_level: number | null;
          energy_level: number | null;
          sleep_quality: number | null;
          daily_goals: string[] | null;
          day_reflection: string | null;
          stress_level: number | null;
          meal_satisfaction: number | null;
          tomorrow_focus: string | null;
          healing_score_impact: number | null;
          completed_at: string;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          check_in_type: 'morning' | 'evening';
          check_in_date: string;
          mood_level?: number | null;
          energy_level?: number | null;
          sleep_quality?: number | null;
          daily_goals?: string[] | null;
          day_reflection?: string | null;
          stress_level?: number | null;
          meal_satisfaction?: number | null;
          tomorrow_focus?: string | null;
          healing_score_impact?: number | null;
          completed_at?: string;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          check_in_type?: 'morning' | 'evening';
          check_in_date?: string;
          mood_level?: number | null;
          energy_level?: number | null;
          sleep_quality?: number | null;
          daily_goals?: string[] | null;
          day_reflection?: string | null;
          stress_level?: number | null;
          meal_satisfaction?: number | null;
          tomorrow_focus?: string | null;
          healing_score_impact?: number | null;
          completed_at?: string;
          created_at?: string;
          updated_at?: string | null;
        };
      };
      healing_scores: {
        Row: {
          id: string;
          user_id: string;
          score: number;
          score_date: string;
          factors: any | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          score: number;
          score_date: string;
          factors?: any | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          score?: number;
          score_date?: string;
          factors?: any | null;
          created_at?: string;
          updated_at?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}