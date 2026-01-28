"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function StressScreen() {
  const { data, updateData } = useOnboarding();
  const [stressLevel, setStressLevel] = useState(data.stress_level || 0);

  const handleStressSelect = (level: number) => {
    setStressLevel(level);
    updateData({ stress_level: level });
  };

  const options = [
    { value: 3, label: "High", description: "Feeling overwhelmed", emoji: "⚡", iconBg: "bg-orange-100", iconColor: "text-orange-600" },
    { value: 2, label: "Moderate", description: "Some pressure, manageable", emoji: "😐", iconBg: "bg-yellow-100", iconColor: "text-yellow-600" },
    { value: 1, label: "Low", description: "Feeling calm and balanced", emoji: "🌱", iconBg: "bg-green-100", iconColor: "text-green-600" },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar with Badge */}
      <div className="relative mb-8">
        <RobotAvatar variant="small" />
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          How stressed do you feel lately?
        </h1>
        <p className="text-xl text-text-secondary mb-2">
          Understanding your stress helps us optimize
        </p>
        <p className="text-xl text-text-secondary">
          your healing journey
        </p>
      </div>

      {/* Stress Options */}
      <div className="w-full max-w-lg space-y-4">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleStressSelect(option.value)}
            className={`w-full p-6 rounded-3xl border-3 transition-all duration-200 ${
              stressLevel === option.value
                ? 'border-primary-500 bg-white shadow-xl scale-105'
                : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex items-center space-x-6">
              {/* Icon */}
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center ${option.iconBg} border-2 border-primary-200`}>
                <span className="text-3xl">{option.emoji}</span>
              </div>
              
              {/* Content */}
              <div className="flex-1 text-left">
                <div className="font-bold text-text-primary text-2xl">
                  {option.label}
                </div>
                <div className="text-text-secondary text-lg">
                  {option.description}
                </div>
              </div>
              
              {/* Radio Button */}
              <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center ${
                stressLevel === option.value
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {stressLevel === option.value && (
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