"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AuthChangeEvent } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { computeEntitlement, type EntitlementState } from "@/lib/entitlements";
import type { SubscriptionRow } from "@/lib/subscriptions";

interface EntitlementContextValue extends EntitlementState {
    loading: boolean;
    refresh: () => Promise<void>;
}

const defaultValue: EntitlementContextValue = {
    tier: "free",
    isPremium: false,
    isTrialing: false,
    trialDaysLeft: null,
    subscription: null,
    loading: true,
    refresh: async () => { },
};

const EntitlementContext = createContext<EntitlementContextValue>(defaultValue);

export function useEntitlement() {
    return useContext(EntitlementContext);
}

interface Props {
    children: ReactNode;
    initialSubscription?: SubscriptionRow | null;
}

export function EntitlementProvider({ children, initialSubscription }: Props) {
    const [subscription, setSubscription] = useState<SubscriptionRow | null>(initialSubscription ?? null);
    const [loading, setLoading] = useState(!initialSubscription);

    const fetchSubscription = async () => {
        try {
            const supabase = getSupabaseBrowserClient();
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                setSubscription(null);
                return;
            }

            const { data, error } = await supabase
                .from("subscriptions")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false })
                .limit(1)
                .maybeSingle();

            if (error) {
                console.error("Failed to fetch subscription:", error);
                return;
            }

            setSubscription(data);
        } catch (err) {
            console.error("Error fetching subscription:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!initialSubscription) {
            fetchSubscription();
        }

        // Subscribe to auth changes to refetch subscription
        const supabase = getSupabaseBrowserClient();
        const { data: { subscription: authSubscription } } = supabase.auth.onAuthStateChange(
            (event: AuthChangeEvent) => {
                if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
                    fetchSubscription();
                } else if (event === "SIGNED_OUT") {
                    setSubscription(null);
                }
            }
        );

        return () => {
            authSubscription.unsubscribe();
        };
    }, [initialSubscription]);

    const entitlement = computeEntitlement(subscription);

    const value: EntitlementContextValue = {
        ...entitlement,
        loading,
        refresh: fetchSubscription,
    };

    return (
        <EntitlementContext.Provider value={value}>
            {children}
        </EntitlementContext.Provider>
    );
}
