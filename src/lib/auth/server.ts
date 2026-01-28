import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "../supabase/server";
import type { User } from "@supabase/supabase-js";

export type SessionContext = {
  supabase: Awaited<ReturnType<typeof getSupabaseServerClient>>;
  user: User;
};

export async function requireUser(redirectTo = "/sign-in"): Promise<SessionContext> {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect(`${redirectTo}?redirect=${encodeURIComponent("/")}`);
  }

  return { supabase, user };
}

export async function getUserSession(): Promise<SessionContext | null> {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  return { supabase, user };
}
