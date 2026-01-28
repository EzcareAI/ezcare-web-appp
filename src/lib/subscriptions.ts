import type { Database } from "./supabase/types";

export type SubscriptionRow = Database["public"]["Tables"]["subscriptions"]["Row"];

export const MAIN_PLANS = [
  { id: "monthly", label: "Monthly", price: 10.99, cadence: "month" },
  { id: "yearly", label: "Yearly", price: 39.99, cadence: "year" },
] as const;

export const FALLBACK_PLAN = { id: "fallback-yearly", label: "Exclusive Yearly", price: 29.99, cadence: "year" };

export const FREE_TRIAL_DAYS = 7;

export type PlanId = (typeof MAIN_PLANS)[number]["id"] | typeof FALLBACK_PLAN.id;

export function isTrialActive(subscription: SubscriptionRow | null) {
  if (!subscription?.trial_ends_at) return false;
  const ends = new Date(subscription.trial_ends_at).getTime();
  return Number.isFinite(ends) && ends > Date.now();
}

export function isSubscriptionActive(subscription: SubscriptionRow | null) {
  if (!subscription) return false;
  if (subscription.status === "active") return true;
  if (subscription.status === "trialing") return isTrialActive(subscription);
  return false;
}

export function computeTrialEnd(now = new Date()) {
  const expires = new Date(now);
  expires.setDate(now.getDate() + FREE_TRIAL_DAYS);
  return expires.toISOString();
}
