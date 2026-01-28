"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function ActivityScreen() {
  const { data, updateData } = useOnboarding();
  const [activityLevel, setActivityLevel] = useState(data.activity_level || "");

  const handleActivitySelect = (level: string) => {
    setActivityLevel(level);
    updateData({ activity_level: level });
  };

  const options = [
    { 
      value: "sedentary", 
      label: "Sedentary", 
      description: "Little to no exercise",
      icon: "🪑"
    },
    { 
      value: "light", 
      label: "Light Activity", 
      description: "1-2 workouts per week",
      icon: "🚶"
    },
    { 
      value: "moderate", 
      label: "Moderate Activity", 
      description: "3-4 workouts per week",
      icon: "🏃"
    },
    { 
      value: "active", 
      label: "Very Active", 
      description: "5-6 workouts per week",
      icon: "🏋️"
    },
    { 
      value: "athlete", 
      label: "Athlete", 
      description: "Daily intense training",
      icon: "🏆"
    },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar */}
      <div className="mb-8">
        <RobotAvatar variant="small" />
      </div>

      {/* Title - Only One Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          How many workouts do you do per week?
        </h1>
        <p className="text-xl text-text-secondary">
          This helps us customize your activity recommendations.
        </p>
      </div>

      {/* Activity Options */}
      <div className="w-full max-w-2xl space-y-4 mb-16">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleActivitySelect(option.value)}
            className={`w-full p-6 rounded-3xl border-3 transition-all duration-200 ${
              activityLevel === option.value
                ? 'border-primary-500 bg-white shadow-xl scale-105'
                : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex items-center space-x-6">
              {/* Icon */}
              <div className="w-16 h-16 rounded-3xl bg-primary-100 flex items-center justify-center border-2 border-primary-200">
                <span className="text-3xl">{option.icon}</span>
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
                activityLevel === option.value
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {activityLevel === option.value && (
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