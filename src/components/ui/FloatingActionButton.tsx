"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const quickActions = [
    {
      label: "Log Meal",
      icon: "🍽️",
      route: "/meal-logs",
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      label: "Morning Check-in",
      icon: "🌅",
      route: "/check-in/morning",
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      label: "Evening Check-in",
      icon: "🌙",
      route: "/check-in/evening",
      color: "bg-purple-500 hover:bg-purple-600",
    },
    {
      label: "Chat",
      icon: "💬",
      route: "/chat",
      color: "bg-pink-500 hover:bg-pink-600",
    },
  ];

  const handleAction = (route: string) => {
    router.push(route);
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className="fixed bottom-20 right-6 z-50 flex flex-col-reverse items-end gap-3">
        {isOpen && (
          <div className="flex flex-col-reverse gap-3 animate-in slide-in-from-bottom-4 fade-in duration-200">
            {quickActions.map((action, index) => (
              <button
                key={action.route}
                onClick={() => handleAction(action.route)}
                className={`${action.color} text-white rounded-full px-5 py-3 shadow-lg flex items-center gap-3 font-semibold transition-all hover:scale-105 hover:shadow-xl`}
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <span className="text-xl">{action.icon}</span>
                <span className="text-sm">{action.label}</span>
              </button>
            ))}
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all ${
            isOpen
              ? "bg-slate-700 hover:bg-slate-800 rotate-45"
              : "bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          }`}
        >
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </div>
    </>
  );
}
