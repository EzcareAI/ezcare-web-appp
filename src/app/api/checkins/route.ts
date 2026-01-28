import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type MorningPayload = {
  mood_level: number;
  energy_level: number;
  sleep_quality: number;
  daily_goals?: string[];
};

type EveningPayload = {
  day_reflection: string;
  stress_level: number;
  meal_satisfaction: number;
  tomorrow_focus: string;
};

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function clampRating(value: number) {
  if (!Number.isFinite(value)) return null;
  return Math.min(5, Math.max(1, Math.round(value)));
}

function calculateMorningImpact(payload: MorningPayload) {
  const { mood_level, energy_level, sleep_quality } = payload;
  const avg = (mood_level + energy_level + sleep_quality) / 3;
  return (avg - 3) * 0.5;
}

function calculateEveningImpact(payload: EveningPayload) {
  const invertedStress = 6 - payload.stress_level;
  const avg = (invertedStress + payload.meal_satisfaction) / 2;
  return (avg - 3) * 0.5;
}

export async function GET(request: NextRequest) {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const date = request.nextUrl.searchParams.get("date") ?? todayISO();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from("check_ins")
    .select("*")
    .eq("user_id", user.id)
    .eq("check_in_date", date);

  if (error) {
    console.error("Failed to fetch check-ins", error);
    return NextResponse.json({ message: "Could not load check-ins" }, { status: 500 });
  }

  const morning = data?.find((row: any) => row.check_in_type === "morning");
  const evening = data?.find((row: any) => row.check_in_type === "evening");

  return NextResponse.json({
    date,
    morning_completed: Boolean(morning),
    evening_completed: Boolean(evening),
    morning_check_in: morning ?? null,
    evening_check_in: evening ?? null,
  });
}

export async function POST(request: NextRequest) {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const type = body?.type as "morning" | "evening" | undefined;
  const date = (body?.date as string | undefined) ?? todayISO();

  if (type !== "morning" && type !== "evening") {
    return NextResponse.json({ message: "Invalid check-in type" }, { status: 400 });
  }

  if (type === "morning") {
    const payload = body?.payload as MorningPayload;
    const mood = clampRating(payload?.mood_level);
    const energy = clampRating(payload?.energy_level);
    const sleep = clampRating(payload?.sleep_quality);
    if (!mood || !energy || !sleep) {
      return NextResponse.json({ message: "Missing morning fields" }, { status: 400 });
    }

    const daily_goals = Array.isArray(payload?.daily_goals)
      ? payload.daily_goals.filter((g) => typeof g === "string" && g.trim()).slice(0, 3)
      : [];

    const healing_score_impact = calculateMorningImpact({
      mood_level: mood,
      energy_level: energy,
      sleep_quality: sleep,
      daily_goals,
    });

    const { error } = await (supabase as any).from("check_ins").upsert(
      {
        user_id: user.id,
        check_in_type: "morning",
        check_in_date: date,
        mood_level: mood,
        energy_level: energy,
        sleep_quality: sleep,
        daily_goals,
        healing_score_impact,
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,check_in_type,check_in_date" }
    );

    if (error) {
      console.error("Failed to save morning check-in", error);
      return NextResponse.json({ message: "Could not save check-in" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  }

  const payload = body?.payload as EveningPayload;
  const stress = clampRating(payload?.stress_level);
  const meal = clampRating(payload?.meal_satisfaction);
  if (!stress || !meal) {
    return NextResponse.json({ message: "Missing evening fields" }, { status: 400 });
  }

  const day_reflection = payload?.day_reflection?.toString() ?? "";
  const tomorrow_focus = payload?.tomorrow_focus?.toString() ?? "";

  const healing_score_impact = calculateEveningImpact({
    stress_level: stress,
    meal_satisfaction: meal,
    day_reflection,
    tomorrow_focus,
  });

  const { error } = await (supabase as any).from("check_ins").upsert(
    {
      user_id: user.id,
      check_in_type: "evening",
      check_in_date: date,
      stress_level: stress,
      meal_satisfaction: meal,
      day_reflection,
      tomorrow_focus,
      healing_score_impact,
      completed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,check_in_type,check_in_date" }
  );

  if (error) {
    console.error("Failed to save evening check-in", error);
    return NextResponse.json({ message: "Could not save check-in" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
