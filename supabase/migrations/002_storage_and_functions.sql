-- =====================================================
-- EZCare AI: Storage & Weekly Score Function Migration
-- Run this migration in Supabase SQL Editor
-- =====================================================

-- 1. STORAGE: Create 'meal-images' bucket if not exists
INSERT INTO storage.buckets (id, name, public, avif_autodetection)
VALUES ('meal-images', 'meal-images', true, false)
ON CONFLICT (id) DO NOTHING;

-- 2. STORAGE POLICIES
-- NOTE: We do NOT enable RLS here as it is managed by Supabase system.

-- Allow users to view any public image in meal-images
DROP POLICY IF EXISTS "Public View Access" ON storage.objects;
CREATE POLICY "Public View Access" ON storage.objects
  FOR SELECT USING (bucket_id = 'meal-images');

-- Allow authenticated users to upload their own images
-- Path must start with user_id/
DROP POLICY IF EXISTS "Authenticated User Upload" ON storage.objects;
CREATE POLICY "Authenticated User Upload" ON storage.objects
  FOR INSERT 
  WITH CHECK (
    bucket_id = 'meal-images' 
    AND auth.role() = 'authenticated'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Allow users to update/delete their own images
DROP POLICY IF EXISTS "Authenticated User Update" ON storage.objects;
CREATE POLICY "Authenticated User Update" ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'meal-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

DROP POLICY IF EXISTS "Authenticated User Delete" ON storage.objects;
CREATE POLICY "Authenticated User Delete" ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'meal-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );


-- 3. CRON FUNCTION: Weekly Healing Score Calculation
-- This function will be called by the remote Cron Job (via RPC)
-- It aggregates the last 7 days of logs for each user and inserts a new 'healing_scores' record.

CREATE OR REPLACE FUNCTION calculate_weekly_scores()
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER -- Runs as database owner (admin) to access all data
AS $$
DECLARE
  processed_count int := 0;
  user_record record;
  avg_meal_score numeric;
  avg_check_in_score numeric;
  final_score int;
BEGIN
  -- Loop through all users who have had activity in the last 7 days
  FOR user_record IN 
    SELECT DISTINCT user_id FROM profiles
  LOOP
    -- 1. Calculate Average Meal Score (last 7 days)
    SELECT AVG(score) INTO avg_meal_score
    FROM meal_logs
    WHERE user_id = user_record.user_id
    AND logged_at >= NOW() - INTERVAL '7 days';

    -- 2. Calculate Average Check-in Mood (mapped to 0-100)
    -- Mood is 1-5. (Mood-1)*25 gives 0, 25, 50, 75, 100.
    SELECT AVG((mood_level - 1) * 25) INTO avg_check_in_score
    FROM check_ins
    WHERE user_id = user_record.user_id
    AND created_at >= NOW() - INTERVAL '7 days';

    -- Default to 50 if no data
    avg_meal_score := COALESCE(avg_meal_score, 50);
    avg_check_in_score := COALESCE(avg_check_in_score, 50);

    -- Weighted Score: 60% Meals, 40% Mood
    final_score := ROUND((avg_meal_score * 0.6) + (avg_check_in_score * 0.4));

    -- 3. Insert into healing_scores
    INSERT INTO healing_scores (user_id, score, week_start_date, notes)
    VALUES (
      user_record.user_id, 
      final_score, 
      DATE_TRUNC('week', NOW()), -- Start of current week
      'Weekly Aggregation: Meals (' || ROUND(avg_meal_score,1) || '), Mood (' || ROUND(avg_check_in_score,1) || ')'
    )
    ON CONFLICT (user_id, week_start_date) 
    DO UPDATE SET score = EXCLUDED.score, notes = EXCLUDED.notes;

    processed_count := processed_count + 1;
  END LOOP;

  RETURN json_build_object('processed', processed_count, 'status', 'success');
END;
$$;
