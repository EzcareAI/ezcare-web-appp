"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function EnableGuidanceScreen() {
  const { data, updateData } = useOnboarding();
  const [dailyGuidance, setDailyGuidance] = useState(data.daily_guidance_opt_in ?? true);

  const handleGuidanceToggle = (enabled: boolean) => {
    setDailyGuidance(enabled);
    updateData({ daily_guidance_opt_in: enabled });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar with Notification Badge */}
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center shadow-xl">
          <span className="text-3xl">🤖</span>
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">🔔</span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Want EZBuddy to guide you every day?
        </h1>
        <p className="text-xl text-text-secondary mb-2">
          Daily healing check-ins boost
        </p>
        <p className="text-xl text-text-secondary">
          results by <span className="text-green-600 font-bold">300%</span>.
        </p>
      </div>

      {/* Phone Mockup */}
      <div className="w-full max-w-sm mb-8">
        <div className="bg-white rounded-3xl p-4 shadow-xl border-4 border-gray-200">
          {/* Phone Header */}
          <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            </div>
            <span className="font-bold">9:41</span>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-2 border border-gray-400 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-teal-50 rounded-2xl">
              <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">🤖</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">EZCare AI</span>
                  <span className="text-xs text-gray-500">now</span>
                </div>
                <p className="text-xs text-gray-700">
                  Good morning! 📊 Ready for your daily healing check-in? Your inflammation levels are improving!
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-teal-50 rounded-2xl">
              <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">🤖</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">EZCare AI</span>
                  <span className="text-xs text-gray-500">2h ago</span>
                </div>
                <p className="text-xs text-gray-700">
                  Time for your afternoon energy boost! 💚 Your personalized nutrition tip is ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="w-full max-w-lg mb-8">
        <div className="bg-green-100 rounded-3xl p-6 shadow-lg">
          <h3 className="font-bold text-green-800 text-lg text-center mb-4">
            Users with notifications enabled see:
          </h3>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600 mb-1">300%</div>
              <div className="text-sm text-green-700">Better Results</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">85%</div>
              <div className="text-sm text-blue-700">Higher Consistency</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600 mb-1">90%</div>
              <div className="text-sm text-purple-700">Goal Achievement</div>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Options */}
      <div className="w-full max-w-lg space-y-4">
        <button
          onClick={() => handleGuidanceToggle(true)}
          className={`w-full p-6 rounded-3xl border-3 transition-all duration-200 ${
            dailyGuidance
              ? 'border-primary-500 bg-white shadow-xl scale-105'
              : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
          }`}
        >
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center ${
              dailyGuidance
                ? 'border-primary-500 bg-primary-500'
                : 'border-gray-400'
            }`}>
              {dailyGuidance && (
                <div className="w-3 h-3 bg-white rounded-full"></div>
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="font-bold text-text-primary text-xl">
                Yes, guide me daily!
              </div>
              <div className="text-text-secondary text-lg">
                Get personalized support every day
              </div>
            </div>
          </div>
        </button>

        <button
          onClick={() => handleGuidanceToggle(false)}
          className={`w-full p-6 rounded-3xl border-3 transition-all duration-200 ${
            !dailyGuidance
              ? 'border-primary-500 bg-white shadow-xl scale-105'
              : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
          }`}
        >
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center ${
              !dailyGuidance
                ? 'border-primary-500 bg-primary-500'
                : 'border-gray-400'
            }`}>
              {!dailyGuidance && (
                <div className="w-3 h-3 bg-white rounded-full"></div>
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="font-bold text-text-primary text-xl">
                Maybe later
              </div>
              <div className="text-text-secondary text-lg">
                You can enable this in settings
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}