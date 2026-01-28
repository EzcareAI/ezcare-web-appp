import { getSupabaseServerClient } from "../supabase/server";
import type { SubscriptionRow } from "../subscriptions";

export async function fetchSubscriptionForUser(userId: string): Promise<SubscriptionRow | null> {
  const supabase = await getSupabaseServerClient();
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch subscription", error);
    return null;
  }

  return data ?? null;
}
