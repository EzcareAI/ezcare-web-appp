"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function PriorityGoalScreen() {
  const { data, updateData } = useOnboarding();
  const [priorityGoal, setPriorityGoal] = useState(data.priority_goal || "");

  const handlePrioritySelect = (priority: string) => {
    setPriorityGoal(priority);
    updateData({ priority_goal: priority });
  };

  const options = [
    { 
      value: "energy", 
      label: "Boost energy", 
      description: "Feel more energized daily",
      emoji: "⚡",
      iconBg: "bg-yellow-100"
    },
    { 
      value: "sleep", 
      label: "Improve sleep", 
      description: "Better rest and recovery",
      emoji: "🌙",
      iconBg: "bg-blue-100"
    },
    { 
      value: "digestion", 
      label: "Improve digestion", 
      description: "Better gut health",
      emoji: "🍎",
      iconBg: "bg-green-100"
    },
    { 
      value: "inflammation", 
      label: "Reduce inflammation", 
      description: "Natural healing approach",
      emoji: "🔥",
      iconBg: "bg-red-100"
    },
    { 
      value: "weight", 
      label: "Lose weight naturally", 
      description: "Sustainable weight management",
      emoji: "💗",
      iconBg: "bg-pink-100"
    },
    { 
      value: "overall", 
      label: "Overall health", 
      description: "Complete wellness approach",
      emoji: "💜",
      iconBg: "bg-purple-100"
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
          Which one should EZBuddy focus on first?
        </h1>
        <p className="text-xl text-text-secondary">
          Choose your top priority
        </p>
      </div>

      {/* Priority Options */}
      <div className="w-full max-w-lg space-y-4 mb-8">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handlePrioritySelect(option.value)}
            className={`w-full p-6 rounded-3xl border-3 transition-all duration-200 ${
              priorityGoal === option.value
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
                priorityGoal === option.value
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {priorityGoal === option.value && (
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