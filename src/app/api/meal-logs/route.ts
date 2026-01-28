import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("meal_logs")
      .select("*")
      .eq("user_id", user.id)
      .order("logged_at", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Failed to fetch meal logs", error);
      return NextResponse.json({ message: "Could not fetch meal logs" }, { status: 500 });
    }

    return NextResponse.json({ data: data ?? [] });
  } catch (error) {
    console.error("Unexpected error in GET /api/meal-logs:", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
    }

    const title = body?.title as string | undefined;
    const mealType = body?.meal_type as string | undefined;
    const notes = body?.notes as string | undefined;
    const loggedAt = body?.logged_at as string | undefined;
    const score = body?.score as number | undefined;
    const imageUrl = body?.image_url as string | undefined;
    const imagePath = body?.image_path as string | undefined;

    // Validation
    if (!title || title.trim().length === 0) {
      return NextResponse.json({ message: "Title is required" }, { status: 400 });
    }

    if (title.length > 200) {
      return NextResponse.json({ message: "Title must be less than 200 characters" }, { status: 400 });
    }

    if (score !== undefined && score !== null) {
      if (!Number.isFinite(score) || score < 0 || score > 100) {
        return NextResponse.json({ message: "Score must be between 0 and 100" }, { status: 400 });
      }
    }

    const validMealTypes = ['breakfast', 'lunch', 'dinner', 'snack', 'balanced'];
    if (mealType && !validMealTypes.includes(mealType)) {
      return NextResponse.json({ message: "Invalid meal type" }, { status: 400 });
    }

    if (notes && notes.length > 1000) {
      return NextResponse.json({ message: "Notes must be less than 1000 characters" }, { status: 400 });
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any).from("meal_logs").insert({
      user_id: user.id,
      title: title.trim(),
      meal_type: mealType ?? null,
      notes: notes?.trim() ?? null,
      logged_at: loggedAt ?? new Date().toISOString(),
      score: Number.isFinite(score) ? score : null,
      image_url: imageUrl ?? null,
      image_path: imagePath ?? null,
    }).select().single();

    if (error) {
      console.error("Failed to insert meal log", error);
      return NextResponse.json({ message: "Could not save meal log" }, { status: 500 });
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Unexpected error in POST /api/meal-logs:", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
