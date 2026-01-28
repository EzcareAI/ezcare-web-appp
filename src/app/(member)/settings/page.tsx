import Link from "next/link";
import { requireUser } from "@/lib/auth/server";
import { fetchSubscriptionForUser } from "@/lib/data/subscription";
import { isTrialActive } from "@/lib/subscriptions";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import PageHero from "@/components/PageHero";
import { signOut, updateNotifications, updateProfile } from "./actions";

export const metadata = {
  title: "Settings | EZCare AI",
};

interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  timezone: string | null;
}

interface NotificationSettings {
  id: string;
  user_id: string;
  enabled: boolean | null;
  morning_time: string | null;
  evening_time: string | null;
  timezone: string | null;
  next_morning_at: string | null;
  next_evening_at: string | null;
}

export default async function SettingsPage() {
  const { user } = await requireUser("/sign-in");
  const supabase = await getSupabaseServerClient();
  const subscription = await fetchSubscriptionForUser(user.id);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: profile } = await (supabase as any)
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle() as { data: Profile | null };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: notificationSettings } = await (supabase as any)
    .from("notification_settings")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle() as { data: NotificationSettings | null };

  return (
    <div className="space-y-6 pb-24">
      <PageHero
        eyebrow="Settings"
        title="Account & Notifications"
        description="Manage account data, reminders, and billing."
      />

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
          <p className="text-sm text-slate-600">Edit basic account data stored alongside health inputs.</p>
        </div>

        <form className="space-y-3" action={updateProfile}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-900">Full name</label>
            <input
              name="full_name"
              defaultValue={profile?.full_name ?? ""}
              placeholder="Jane Doe"
              className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-slate-500"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-900">Timezone</label>
            <input
              name="timezone"
              defaultValue={profile?.timezone ?? "UTC"}
              placeholder="America/Los_Angeles"
              className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-slate-500"
            />
          </div>

          <button type="submit" className="h-11 rounded-xl bg-slate-900 text-white">
            Save profile
          </button>
        </form>
      </section>

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Notification schedule</h2>
          <p className="text-sm text-slate-600">
            Times are stored server-side so daily reminders can be scheduled reliably.
          </p>
        </div>

        <form className="space-y-3" action={updateNotifications}>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <input
              type="checkbox"
              name="enabled"
              defaultChecked={notificationSettings?.enabled ?? true}
              className="h-4 w-4"
            />
            Enable reminders
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-900">Morning reminder</label>
              <input
                type="time"
                name="morning_time"
                defaultValue={notificationSettings?.morning_time ?? "09:00"}
                className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-slate-500"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-900">Evening reminder</label>
              <input
                type="time"
                name="evening_time"
                defaultValue={notificationSettings?.evening_time ?? "21:00"}
                className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-slate-500"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-900">Timezone</label>
            <input
              name="timezone"
              defaultValue={notificationSettings?.timezone ?? profile?.timezone ?? "UTC"}
              placeholder="UTC"
              className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-slate-500"
            />
          </div>

          <div className="rounded-xl bg-slate-50 px-3 py-3 text-xs text-slate-600">
            Next morning: {notificationSettings?.next_morning_at ?? "not set"} <br />
            Next evening: {notificationSettings?.next_evening_at ?? "not set"}
          </div>

          <button type="submit" className="h-11 rounded-xl bg-slate-900 text-white">
            Save notification times
          </button>
        </form>
      </section>

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm shadow-slate-900/5 backdrop-blur">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Billing</h2>
          <p className="text-sm text-slate-600">Main and fallback offers with trial visibility.</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-sm text-slate-700">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-900">Plan</span>
            <span>{subscription?.plan ?? "none"}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold text-slate-900">Status</span>
            <span>{subscription?.status ?? "not started"}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold text-slate-900">Trial ends</span>
            <span>{subscription?.trial_ends_at ?? "n/a"}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold text-slate-900">Period end</span>
            <span>{subscription?.period_end ?? subscription?.renewal_date ?? "n/a"}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-semibold text-slate-900">Entitlement</span>
            <span>{subscription?.entitlement ? "active" : "inactive"}</span>
          </div>
          {subscription?.status_reason ? (
            <div className="mt-2 text-xs text-slate-500">Reason: {subscription.status_reason}</div>
          ) : null}
          {isTrialActive(subscription) ? (
            <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
              Trial is active. Keep using EZCare AI while we validate conversion.
            </p>
          ) : null}
        </div>

        <div className="flex gap-3">
          <Link
            href="/paywall"
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-900"
          >
            Manage plan
          </Link>
        </div>
      </section>

      <form action={signOut}>
        <button
          type="submit"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-900"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}
