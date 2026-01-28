import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  try {
    const { id } = await params;

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ message: "Invalid meal log ID" }, { status: 400 });
    }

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

    // Validation
    if (body.title !== undefined) {
      if (!body.title || body.title.trim().length === 0) {
        return NextResponse.json({ message: "Title cannot be empty" }, { status: 400 });
      }
      if (body.title.length > 200) {
        return NextResponse.json({ message: "Title must be less than 200 characters" }, { status: 400 });
      }
    }

    if (body.score !== undefined && body.score !== null) {
      if (!Number.isFinite(body.score) || body.score < 0 || body.score > 100) {
        return NextResponse.json({ message: "Score must be between 0 and 100" }, { status: 400 });
      }
    }

    const validMealTypes = ['breakfast', 'lunch', 'dinner', 'snack', 'balanced'];
    if (body.meal_type && !validMealTypes.includes(body.meal_type)) {
      return NextResponse.json({ message: "Invalid meal type" }, { status: 400 });
    }

    if (body.notes && body.notes.length > 1000) {
      return NextResponse.json({ message: "Notes must be less than 1000 characters" }, { status: 400 });
    }

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    const allowedFields = ["title", "notes", "meal_type", "logged_at", "score", "image_url", "image_path"];
    allowedFields.forEach((field) => {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("meal_logs")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error) {
      console.error("Failed to update meal log", error);
      return NextResponse.json({ message: "Could not update meal log" }, { status: 500 });
    }

    if (!data) {
      return NextResponse.json({ message: "Meal log not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Unexpected error in PUT /api/meal-logs/[id]:", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  try {
    const { id } = await params;

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ message: "Invalid meal log ID" }, { status: 400 });
    }

    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // First, get the meal to check if it has an image to delete from storage
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: meal } = await (supabase as any)
      .from("meal_logs")
      .select("image_path")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

    // Delete the meal log
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from("meal_logs")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      console.error("Failed to delete meal log", error);
      return NextResponse.json({ message: "Could not delete meal log" }, { status: 500 });
    }

    // If meal had an image, try to delete it from storage (non-blocking)
    if (meal?.image_path) {
      supabase.storage
        .from("meal-images")
        .remove([meal.image_path as string])
        .catch((err: unknown) => console.error("Failed to delete meal image from storage", err));
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Unexpected error in DELETE /api/meal-logs/[id]:", error);
    return NextResponse.json(
      { message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
