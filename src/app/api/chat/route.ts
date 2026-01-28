import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { z } from "zod";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { EZBUDDY_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { canAccessPremium } from "@/lib/entitlements";
import { fetchSubscriptionForUser } from "@/lib/data/subscription";

export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const supabase = await getSupabaseServerClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return new Response("Unauthorized", { status: 401 });
        }

        // Entitlement Check
        const subscription = await fetchSubscriptionForUser(user.id);
        if (!canAccessPremium(subscription)) {
            return new Response("Premium subscription required", { status: 403 });
        }

        const { messages } = await req.json();

        // Context Loading (Parallel for speed)
        const [
            { data: profile },
            { data: checkIns },
            { data: mealLogs }
        ] = await Promise.all([
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (supabase as any).from("profiles").select("full_name").eq("user_id", user.id).single(),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (supabase as any).from("check_ins").select("check_in_type, mood_level, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(3),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (supabase as any).from("meal_logs").select("title, meal_type, score, logged_at").eq("user_id", user.id).order("logged_at", { ascending: false }).limit(3)
        ]);

        // Construct Context String
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const userName = (profile as any)?.full_name || "Friend";
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const checkInString = checkIns?.map((c: any) => `[${new Date(c.created_at).toLocaleDateString()}] ${c.check_in_type} (Mood: ${c.mood_level}/5)`).join(", ") || "None";
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mealLogString = mealLogs?.map((m: any) => `[${new Date(m.logged_at).toLocaleDateString()}] ${m.title} (${m.score}/100)`).join(", ") || "None";

        const contextString = `
USER CONTEXT:
- Name: ${userName}
- Recent Check-ins: ${checkInString}
- Recent Meals: ${mealLogString}
`;

        // Note: 'streamText' result doesn't need 'await' for the stream itself, but for the promise it returns
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const messagesMapped = (messages as any[]).map(m => ({
            role: m.role,
            content: m.content
        }));

        const result = streamText({
            model: openai("gpt-4o"), // Or 'gpt-3.5-turbo' depending on budget
            system: EZBUDDY_SYSTEM_PROMPT + contextString,
            messages: messagesMapped,
            onFinish: async ({ text }) => {
                // Optional: Log chat history to DB here if needed
            },
        });

        return result.toTextStreamResponse();
    } catch (error) {
        console.error("Chat error:", error);
        return new Response("Internal Server Error", { status: 500 });
    }
}
