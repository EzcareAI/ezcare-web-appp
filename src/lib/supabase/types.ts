export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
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
        Relationships: [];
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
          period_end: string | null;
          renewal_date: string | null;
          entitlement: boolean | null;
          status_reason: string | null;
          created_at: string;
          updated_at: string | null;
          metadata: Json | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          plan: string;
          status: string;
          price?: number | null;
          currency?: string | null;
          trial_ends_at?: string | null;
          period_end?: string | null;
          renewal_date?: string | null;
          entitlement?: boolean | null;
          status_reason?: string | null;
          created_at?: string;
          updated_at?: string | null;
          metadata?: Json | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          plan?: string;
          status?: string;
          price?: number | null;
          currency?: string | null;
          trial_ends_at?: string | null;
          period_end?: string | null;
          renewal_date?: string | null;
          entitlement?: boolean | null;
          status_reason?: string | null;
          created_at?: string;
          updated_at?: string | null;
          metadata?: Json | null;
        };
        Relationships: [];
      };
      onboarding_answers: {
        Row: {
          id: string;
          user_id: string;
          answers: Json;
          completed_at: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          answers: Json;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          answers?: Json;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      meal_logs: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          notes: string | null;
          meal_type: string | null;
          logged_at: string;
          score: number | null;
          image_url: string | null;
          image_path: string | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          notes?: string | null;
          meal_type?: string | null;
          logged_at?: string;
          score?: number | null;
          image_url?: string | null;
          image_path?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          notes?: string | null;
          meal_type?: string | null;
          logged_at?: string;
          score?: number | null;
          image_url?: string | null;
          image_path?: string | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Relationships: [];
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
        Relationships: [];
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
        Relationships: [];
      };
      healing_scores: {
        Row: {
          id: string;
          user_id: string;
          score: number;
          score_date: string;
          factors: Json | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          score: number;
          score_date: string;
          factors?: Json | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          score?: number;
          score_date?: string;
          factors?: Json | null;
          created_at?: string;
          updated_at?: string | null;
        };
        Relationships: [];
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
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

// Helper types for easier usage
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];

export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];

export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
