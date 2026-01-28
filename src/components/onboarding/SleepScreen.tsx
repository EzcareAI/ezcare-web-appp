"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function SleepScreen() {
  const { data, updateData } = useOnboarding();
  const [sleepQuality, setSleepQuality] = useState(data.sleep_quality || 3);

  const handleSleepSelect = (quality: number) => {
    setSleepQuality(quality);
    updateData({ sleep_quality: quality });
  };

  const sleepOptions = [
    { value: 1, label: "Very poor", emoji: "😫", color: "bg-red-400" },
    { value: 2, label: "Poor", emoji: "😪", color: "bg-orange-400" },
    { value: 3, label: "Fair", emoji: "😐", color: "bg-yellow-400" },
    { value: 4, label: "Good", emoji: "😊", color: "bg-green-400" },
    { value: 5, label: "Excellent", emoji: "😄", color: "bg-blue-400" },
  ];

  const getInfoMessage = () => {
    switch (sleepQuality) {
      case 5:
        return "Excellent sleep is your superpower for natural healing. Keep it up!";
      case 4:
        return "Good sleep supports your body's natural healing. Let's maintain this!";
      case 3:
        return "Fair sleep quality is a good start. We'll help you improve it naturally.";
      case 2:
        return "Below average sleep impacts your healing. We have natural solutions to help.";
      case 1:
        return "Poor sleep significantly increases inflammation. Let's work together to improve this.";
      default:
        return "Fair sleep quality is a good start. We'll help you improve it naturally.";
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar */}
      <div className="mb-8">
        <RobotAvatar variant="small" />
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          How would you rate your sleep?
        </h1>
        <p className="text-xl text-text-secondary">
          Quality sleep reduces inflammation and stress
        </p>
      </div>

      {/* Sleep Emoji Options */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex justify-between items-center mb-6">
          {sleepOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleSleepSelect(option.value)}
              className={`flex flex-col items-center space-y-2 transition-all duration-200 ${
                sleepQuality === option.value ? 'scale-110' : 'scale-100 opacity-70'
              }`}
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${option.color} shadow-lg`}>
                <span className="text-2xl">{option.emoji}</span>
              </div>
              <span className="text-sm font-medium text-text-secondary">{option.label}</span>
            </button>
          ))}
        </div>

        {/* Slider */}
        <div className="relative mb-6">
          <div className="w-full h-4 bg-gray-200 rounded-full">
            <div 
              className="h-4 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full transition-all duration-300"
              style={{ width: `${((sleepQuality - 1) / 4) * 100}%` }}
            />
            <div 
              className="absolute top-1/2 transform -translate-y-1/2 w-6 h-6 bg-white border-4 border-teal-500 rounded-full shadow-lg transition-all duration-300"
              style={{ left: `calc(${((sleepQuality - 1) / 4) * 100}% - 12px)` }}
            />
          </div>
          
          {/* Numbers */}
          <div className="flex justify-between mt-4 text-lg font-medium text-text-secondary">
            {[1, 2, 3, 4, 5].map((num) => (
              <span key={num}>{num}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="w-full max-w-2xl bg-green-100 rounded-3xl p-6 shadow-lg">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xl">💡</span>
          </div>
          <div>
            <h3 className="font-bold text-green-800 text-xl mb-2">Did you know?</h3>
            <p className="text-green-700 text-lg">
              {getInfoMessage()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}