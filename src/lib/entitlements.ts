import type { SubscriptionRow } from "./subscriptions";
import { isSubscriptionActive, isTrialActive } from "./subscriptions";

export type EntitlementTier = "free" | "trial" | "paid";

export interface EntitlementState {
    tier: EntitlementTier;
    isPremium: boolean;
    isTrialing: boolean;
    trialDaysLeft: number | null;
    subscription: SubscriptionRow | null;
}

/**
 * Compute entitlement state from subscription row.
 * This is the single source of truth for what a user can access.
 */
export function computeEntitlement(subscription: SubscriptionRow | null): EntitlementState {
    if (!subscription) {
        return {
            tier: "free",
            isPremium: false,
            isTrialing: false,
            trialDaysLeft: null,
            subscription: null,
        };
    }

    const isTrialing = isTrialActive(subscription);
    const isActive = isSubscriptionActive(subscription);

    if (!isActive) {
        return {
            tier: "free",
            isPremium: false,
            isTrialing: false,
            trialDaysLeft: null,
            subscription,
        };
    }

    if (isTrialing) {
        const trialEnds = new Date(subscription.trial_ends_at!);
        const now = new Date();
        const msLeft = trialEnds.getTime() - now.getTime();
        const daysLeft = Math.max(0, Math.ceil(msLeft / (1000 * 60 * 60 * 24)));

        return {
            tier: "trial",
            isPremium: true,
            isTrialing: true,
            trialDaysLeft: daysLeft,
            subscription,
        };
    }

    // Active, not trialing = paid
    return {
        tier: "paid",
        isPremium: true,
        isTrialing: false,
        trialDaysLeft: null,
        subscription,
    };
}

/**
 * Check if user can access premium features.
 * Shorthand for checking isPremium.
 */
export function canAccessPremium(subscription: SubscriptionRow | null): boolean {
    return computeEntitlement(subscription).isPremium;
}

/**
 * Get a human-readable entitlement label.
 */
export function getEntitlementLabel(entitlement: EntitlementState): string {
    switch (entitlement.tier) {
        case "paid":
            return "Premium";
        case "trial":
            return `Trial (${entitlement.trialDaysLeft} days left)`;
        case "free":
        default:
            return "Free";
    }
}
