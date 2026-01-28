"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { computeNextNotificationTime } from "@/lib/notifications";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/sign-in");
  }

  const fullName = formData.get("full_name")?.toString().trim() || null;
  const timezone = formData.get("timezone")?.toString().trim() || null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase as any).from("profiles").upsert(
    {
      user_id: user.id,
      full_name: fullName,
      timezone,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  revalidatePath("/settings");
}

export async function updateNotifications(formData: FormData) {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/sign-in");
  }

  const enabled = formData.get("enabled") === "on";
  const normalizeTime = (value: FormDataEntryValue | null) => {
    const stringValue = value?.toString() ?? "";
    return /^\d{2}:\d{2}$/.test(stringValue) ? stringValue : null;
  };

  const morningTime = normalizeTime(formData.get("morning_time"));
  const eveningTime = normalizeTime(formData.get("evening_time"));
  const timezone = formData.get("timezone")?.toString().trim() || "UTC";
  const now = new Date();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (supabase as any).from("notification_settings").upsert(
    {
      user_id: user.id,
      enabled,
      morning_time: morningTime,
      evening_time: eveningTime,
      timezone,
      next_morning_at: enabled ? computeNextNotificationTime({ time: morningTime, now, timezone }) : null,
      next_evening_at: enabled ? computeNextNotificationTime({ time: eveningTime, now, timezone }) : null,
      updated_at: now.toISOString(),
    },
    { onConflict: "user_id" }
  );

  revalidatePath("/settings");
}

export async function signOut() {
  const supabase = await getSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/sign-in");
}
