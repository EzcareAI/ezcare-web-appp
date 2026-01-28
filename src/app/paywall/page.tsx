import { redirect } from "next/navigation";
import PaywallForm from "./PaywallForm";
import { requireUser } from "@/lib/auth/server";
import { fetchSubscriptionForUser } from "@/lib/data/subscription";
import { FALLBACK_PLAN, FREE_TRIAL_DAYS, MAIN_PLANS, isSubscriptionActive } from "@/lib/subscriptions";

export const metadata = {
  title: "EZCare AI | Premium",
};

export default async function PaywallPage() {
  const { user } = await requireUser("/sign-in");
  const subscription = await fetchSubscriptionForUser(user.id);

  if (isSubscriptionActive(subscription)) {
    redirect("/app");
  }

  return (
    <div className="min-h-dvh bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col px-6 py-10">
        <div className="flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-white">Premium Access</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 leading-tight">
            Unlock Your Complete Healing Journey
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Start your {FREE_TRIAL_DAYS}-day free trial and experience the full power of personalized healing guidance.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-lg">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="text-lg font-bold text-slate-900">Premium Features</div>
              <p className="text-sm text-slate-600 mt-1">
                Everything you need for your healing journey
              </p>
            </div>
            <div className="rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow-md">
              {FREE_TRIAL_DAYS} Days Free
            </div>
          </div>

          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">✓</span>
              <span>Personalized healing score tracking</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-100 text-purple-600">✓</span>
              <span>AI-powered chat with EZBuddy</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">✓</span>
              <span>Daily check-ins & progress analytics</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-orange-600">✓</span>
              <span>Meal logging with image upload</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pink-100 text-pink-600">✓</span>
              <span>Smart notifications & reminders</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">✓</span>
              <span>Cancel anytime, no commitments</span>
            </li>
          </ul>
        </div>

        <PaywallForm
          mainPlans={MAIN_PLANS}
          fallbackPlan={FALLBACK_PLAN}
          trialDays={FREE_TRIAL_DAYS}
          existingPlan={subscription?.plan ?? null}
          userId={user.id}
        />
      </div>
    </div>
  );
}
