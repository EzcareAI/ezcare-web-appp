"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function BlockersScreen() {
  const { data, updateData } = useOnboarding();
  const [blocker, setBlocker] = useState(data.blocker || "");

  const handleBlockerSelect = (selectedBlocker: string) => {
    setBlocker(selectedBlocker);
    updateData({ blocker: selectedBlocker });
  };

  const blockers = [
    { 
      value: "consistency", 
      label: "Lack of consistency", 
      emoji: "📅",
      iconBg: "bg-red-100"
    },
    { 
      value: "stress", 
      label: "Stress", 
      emoji: "😰",
      iconBg: "bg-yellow-100"
    },
    { 
      value: "schedule", 
      label: "Busy schedule", 
      emoji: "⏰",
      iconBg: "bg-blue-100"
    },
    { 
      value: "eating", 
      label: "Unhealthy eating", 
      emoji: "🍔",
      iconBg: "bg-purple-100"
    },
    { 
      value: "motivation", 
      label: "Low motivation", 
      emoji: "🔋",
      iconBg: "bg-gray-100"
    },
    { 
      value: "cravings", 
      label: "Cravings", 
      emoji: "🍪",
      iconBg: "bg-orange-100"
    },
    { 
      value: "sleep", 
      label: "Poor sleep routine", 
      emoji: "😴",
      iconBg: "bg-blue-100"
    },
    { 
      value: "discipline", 
      label: "Low discipline", 
      emoji: "🏋️",
      iconBg: "bg-green-100"
    },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar */}
      <div className="mb-8">
        <RobotAvatar variant="small" />
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          What's stopping you from reaching your goals?
        </h1>
        <p className="text-xl text-text-secondary">
          Select all that apply
        </p>
      </div>

      {/* Blockers Grid */}
      <div className="w-full max-w-2xl grid grid-cols-2 gap-4">
        {blockers.map((blockerOption) => (
          <button
            key={blockerOption.value}
            onClick={() => handleBlockerSelect(blockerOption.value)}
            className={`p-6 rounded-3xl border-3 transition-all duration-200 ${
              blocker === blockerOption.value
                ? 'border-primary-500 bg-white shadow-xl scale-105'
                : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-4">
              {/* Icon */}
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center ${blockerOption.iconBg} border-2 border-primary-200`}>
                <span className="text-3xl">{blockerOption.emoji}</span>
              </div>
              
              {/* Label */}
              <div className="font-bold text-text-primary text-lg text-center">
                {blockerOption.label}
              </div>
              
              {/* Radio Button */}
              <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center ${
                blocker === blockerOption.value
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {blocker === blockerOption.value && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}