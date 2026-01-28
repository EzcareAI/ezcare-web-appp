import { NextResponse } from "next/server";
import { FALLBACK_PLAN, MAIN_PLANS, computeTrialEnd } from "@/lib/subscriptions";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const plan = body?.plan as string | undefined;

  const planConfig = [...MAIN_PLANS, FALLBACK_PLAN].find((p) => p.id === plan);
  if (!planConfig) {
    return NextResponse.json({ message: "Invalid plan." }, { status: 400 });
  }

  const trialEndsAt = computeTrialEnd();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any).from("subscriptions").upsert(
    {
      user_id: user.id,
      plan: planConfig.id,
      status: "trialing",
      price: planConfig.price,
      currency: "USD",
      trial_ends_at: trialEndsAt,
      period_end: trialEndsAt,
      renewal_date: trialEndsAt,
      entitlement: true,
      metadata: { cadence: planConfig.cadence, source: planConfig.id === FALLBACK_PLAN.id ? "fallback" : "main" },
      status_reason: "trial_started",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  if (error) {
    console.error("Subscription upsert failed", error);
    return NextResponse.json({ message: "Could not start trial." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, trialEndsAt, plan: planConfig.id });
}
