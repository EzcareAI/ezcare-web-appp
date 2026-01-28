"use client";

import { useEntitlement } from "@/contexts/EntitlementContext";
import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
    /** Content to show when user doesn't have premium access */
    fallback?: ReactNode;
    /** If true, blur the content instead of hiding it completely */
    blur?: boolean;
    /** Custom blur amount (default: 8px) */
    blurAmount?: number;
}

/**
 * Gate component for premium content.
 * Shows children only if user has premium access (trial or paid).
 * Optionally blurs content with an upgrade prompt overlay.
 */
export default function PremiumGate({
    children,
    fallback,
    blur = false,
    blurAmount = 8,
}: Props) {
    const { isPremium, loading, tier, trialDaysLeft } = useEntitlement();

    // Show loading skeleton while checking entitlement
    if (loading) {
        return (
            <div className="animate-pulse rounded-2xl bg-slate-100 p-6">
                <div className="h-4 w-2/3 rounded bg-slate-200 mb-3" />
                <div className="h-4 w-1/2 rounded bg-slate-200" />
            </div>
        );
    }

    // User has premium access
    if (isPremium) {
        return <>{children}</>;
    }

    // Blur mode: show content behind blur with upgrade overlay
    if (blur) {
        return (
            <div className="relative">
                <div
                    className="select-none pointer-events-none"
                    style={{ filter: `blur(${blurAmount}px)` }}
                    aria-hidden="true"
                >
                    {children}
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm rounded-2xl">
                    <div className="text-center p-6 max-w-sm">
                        <div className="text-3xl mb-3">🔒</div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">
                            Premium Content
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">
                            Unlock full access to personalized insights, detailed analytics, and more.
                        </p>
                        <Link
                            href="/paywall"
                            className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                        >
                            Upgrade to Premium
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Custom fallback or default upgrade prompt
    if (fallback) {
        return <>{fallback}</>;
    }

    // Default fallback
    return (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center">
            <div className="text-3xl mb-3">✨</div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Premium Feature
            </h3>
            <p className="text-sm text-slate-600 mb-4">
                This feature requires a premium subscription. Start your free trial to unlock it.
            </p>
            <Link
                href="/paywall"
                className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
            >
                Start 7-Day Free Trial
            </Link>
        </div>
    );
}

/**
 * Simple hook-based premium check for conditional rendering.
 */
export function usePremiumAccess() {
    const { isPremium, loading, tier, trialDaysLeft } = useEntitlement();
    return { isPremium, loading, tier, trialDaysLeft };
}
