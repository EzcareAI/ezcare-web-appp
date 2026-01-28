"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  children: React.ReactNode;
};

type IconProps = {
  active: boolean;
};

const NAV_ITEMS = [
  { href: "/app", label: "Home", icon: HomeIcon },
  { href: "/chat", label: "Chat", icon: ChatIcon },
  { href: "/progress", label: "Progress", icon: ProgressIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

export default function AppShell({ children }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [showQuickActions, setShowQuickActions] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="relative min-h-dvh bg-linear-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-linear-to-b from-white via-white/80 to-transparent blur-3xl" />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-2xl lg:max-w-4xl flex-col px-5 pb-28 pt-8">
        <header className="mb-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-[0_12px_60px_rgba(15,23,42,0.08)] backdrop-blur">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">EZCare</p>
            <p className="text-lg font-semibold text-slate-900">Member area</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white shadow-md shadow-slate-900/20">
            EZ
          </div>
        </header>

        <main className="flex-1 space-y-6">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 shadow-[0_-10px_40px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-2xl lg:max-w-4xl items-center gap-3 px-5 py-3">
          <div className="flex flex-1 items-center justify-between gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group flex flex-1 flex-col items-center gap-1 text-center"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl transition duration-150 ${
                      active
                        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                    }`}
                  >
                    <Icon active={active} />
                  </span>
                  <span
                    className={`text-[11px] font-semibold tracking-wide ${
                      active ? "text-slate-900" : "text-slate-500"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowQuickActions((prev) => !prev)}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/25 transition duration-150 hover:translate-y-[-2px]"
            aria-label="Quick actions"
          >
            <span className="text-xl font-bold leading-none">+</span>
          </button>
        </div>
      </nav>

      {showQuickActions ? (
        <div
          className="fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-sm"
          onClick={() => setShowQuickActions(false)}
        >
          <div className="absolute inset-x-0 bottom-24 mx-auto w-full max-w-2xl lg:max-w-4xl px-5">
            <div
              className="rounded-3xl border border-slate-200 bg-white/95 p-4 shadow-[0_18px_60px_rgba(15,23,42,0.16)] backdrop-blur"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-900">Quick actions</div>
                <button
                  type="button"
                  className="text-xs font-semibold text-slate-500 hover:text-slate-700"
                  onClick={() => setShowQuickActions(false)}
                >
                  Close
                </button>
              </div>

              <div className="grid gap-2 text-sm text-slate-700">
                <QuickAction
                  label="Morning check-in"
                  onClick={() => {
                    setShowQuickActions(false);
                    router.push("/check-in/morning");
                  }}
                />
                <QuickAction
                  label="Evening reflection"
                  onClick={() => {
                    setShowQuickActions(false);
                    router.push("/check-in/evening");
                  }}
                />
                <QuickAction
                  label="Log a meal"
                  onClick={() => {
                    setShowQuickActions(false);
                    router.push("/meal-logs");
                  }}
                />
                <QuickAction
                  label="Chat with EZBuddy"
                  onClick={() => {
                    setShowQuickActions(false);
                    router.push("/chat");
                  }}
                />
                <QuickAction
                  label="Scan food"
                  onClick={() => {
                    setShowQuickActions(false);
                    router.push("/meal-logs/scan");
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function QuickAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-3 text-left transition hover:border-slate-400 hover:bg-slate-50"
      type="button"
      onClick={onClick}
    >
      <span>{label}</span>
      <span className="text-xs font-semibold text-slate-500">Go</span>
    </button>
  );
}

function ChatIcon({ active }: IconProps) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
        className={active ? "fill-white/70 stroke-white" : "stroke-current"}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HomeIcon({ active }: IconProps) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M4 10.5 11.2 4a1.1 1.1 0 0 1 1.6 0L20 10.5V20a1 1 0 0 1-1 1h-4.2a.8.8 0 0 1-.8-.8v-4.7a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1v4.7a.8.8 0 0 1-.8.8H6a1 1 0 0 1-1-1z"
        className={active ? "fill-white/70 stroke-white" : "stroke-current"}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProgressIcon({ active }: IconProps) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M5 13.5V19a1 1 0 0 0 1 1h2.2a.8.8 0 0 0 .8-.8v-7.4a.8.8 0 0 0-.8-.8H6a1 1 0 0 0-1 1Zm6-3V19a1 1 0 0 0 1 1h2.2a.8.8 0 0 0 .8-.8V8.8a.8.8 0 0 0-.8-.8H12a1 1 0 0 0-1 1Zm6-5V19a1 1 0 0 0 1 1h2.2a.8.8 0 0 0 .8-.8V3.8a.8.8 0 0 0-.8-.8H18a1 1 0 0 0-1 1Z"
        className={active ? "fill-white/70 stroke-white" : "stroke-current"}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SettingsIcon({ active }: IconProps) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path
        d="M11 4.3a1 1 0 0 1 2 0l.2 1.2a1 1 0 0 0 1.1.8l1.1-.2a1 1 0 0 1 1.2.7l.4 1.3a1 1 0 0 1-.5 1.2l-1 .5a1 1 0 0 0-.4 1.2l.4 1a1 1 0 0 0 1.1.5l1.1-.3a1 1 0 0 1 1.2.7l.4 1.3a1 1 0 0 1-.5 1.2l-1 .5a1 1 0 0 0-.4 1.2l.4 1a1 1 0 0 1-.8 1.4H17a1 1 0 0 1-.9-.6l-.4-1a1 1 0 0 0-1.1-.6l-1 .2a1 1 0 0 0-.8.8l-.2 1.1a1 1 0 0 1-2 0l-.2-1.2a1 1 0 0 0-1.1-.8l-1.1.2a1 1 0 0 1-1.2-.7l-.4-1.3a1 1 0 0 1 .5-1.2l1-.5a1 1 0 0 0 .4-1.2l-.4-1a1 1 0 0 0-1.1-.5l-1.1.3a1 1 0 0 1-1.2-.7l-.4-1.3a1 1 0 0 1 .5-1.2l1-.5a1 1 0 0 0 .4-1.2l-.4-1A1 1 0 0 0 5 8.6L3.9 9a1 1 0 0 1-1.2-.7l-.4-1.3a1 1 0 0 1 .5-1.2l1-.5a1 1 0 0 0 .4-1.2l-.4-1A1 1 0 0 1 4.6 2h1.3a1 1 0 0 1 .9.6l.4 1a1 1 0 0 0 1.1.6l1-.2a1 1 0 0 0 .8-.8z"
        className={active ? "fill-white/70 stroke-white" : "stroke-current"}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        className={active ? "fill-white stroke-none" : "stroke-current"}
        strokeWidth="1.2"
      />
    </svg>
  );
}
