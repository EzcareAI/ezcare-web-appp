import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const supabase = await getSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { imageUrl } = await req.json();

    if (!imageUrl) {
      return new Response("Image URL required", { status: 400 });
    }

    const result = await generateObject({
      model: openai("gpt-4o"),
      schema: z.object({
        score: z.number().min(0).max(100),
        title: z.string(),
        meal_type: z.enum(["breakfast", "lunch", "dinner", "snack"]),
        calories: z.number(),
        protein: z.number(),
        carbs: z.number(),
        fats: z.number(),
        reasoning: z.string(),
        suggestions: z.array(z.string())
      }),
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Analyze this meal for nutritional value. Estimate calories and macros. Give a health score 0-100 (100 is perfectly balanced/healthy)." },
            { type: "image", image: imageUrl }
          ]
        }
      ]
    });

    return Response.json(result.object);
  } catch (error) {
    console.error("Meal scan error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}