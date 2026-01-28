import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/server";
import { fetchSubscriptionForUser } from "@/lib/data/subscription";
import { isSubscriptionActive } from "@/lib/subscriptions";

type Props = {
  children: React.ReactNode;
  redirectTo?: string;
  requireSubscription?: boolean;
};

export default async function AuthGate({
  children,
  redirectTo = "/sign-in",
  requireSubscription = false,
}: Props) {
  const { user } = await requireUser(redirectTo);

  if (requireSubscription) {
    const subscription = await fetchSubscriptionForUser(user.id);

    if (!isSubscriptionActive(subscription)) {
      redirect("/paywall");
    }
  }

  return <>{children}</>;
}
