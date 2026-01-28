"use client";

import { useEffect, useState } from "react";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function Dopamine1Screen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const weeks = [
    { week: 1, label: "Week 1", description: "Building foundation", value: Math.min(progress, 25) },
    { week: 2, label: "Week 2", description: "Forming habits", value: Math.min(Math.max(progress - 25, 0), 25) },
    { week: 3, label: "Week 3", description: "Seeing results", value: Math.min(Math.max(progress - 50, 0), 25) },
    { week: 4, label: "Week 4", description: "Transformation", value: Math.min(Math.max(progress - 75, 0), 25) },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar with Badge */}
      <div className="relative mb-8">
        <RobotAvatar variant="waving" />
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shadow-lg">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Great Start!
        </h1>
        <p className="text-xl text-text-secondary mb-2">
          Most people never take the first step toward natural healing.
        </p>
        <p className="text-xl text-text-secondary">
          You're already ahead.
        </p>
      </div>

      {/* Progress Section */}
      <div className="w-full max-w-4xl mb-16">
        <h3 className="text-2xl font-bold text-text-primary text-center mb-4">
          Your Journey Progress
        </h3>
        <p className="text-lg text-text-secondary text-center mb-8">
          Energy ↑ Inflammation ↓
        </p>

        {/* Progress Chart */}
        <div className="bg-white/90 rounded-3xl p-8 shadow-xl mb-8">
          <div className="space-y-6">
            {weeks.map((week) => (
              <div key={week.week} className="flex items-center space-x-6">
                <div className="w-20 text-lg font-semibold text-text-secondary">
                  {week.label}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-semibold text-text-primary">
                      {week.description}
                    </span>
                    <span className="text-lg text-text-secondary">
                      {Math.round(week.value)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-cyan-500 to-teal-500 h-3 rounded-full transition-all duration-300 shadow-sm"
                      style={{ width: `${week.value}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-8 text-lg mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
            <span className="text-text-secondary font-medium">Energy Level</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-primary-500 rounded-full"></div>
            <span className="text-text-secondary font-medium">Inflammation</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="bg-white/90 rounded-3xl p-6 text-center shadow-lg">
            <div className="text-3xl font-bold text-primary-600 mb-2">+15%</div>
            <div className="text-lg text-text-secondary font-medium">Expected Energy Boost</div>
          </div>
          <div className="bg-white/90 rounded-3xl p-6 text-center shadow-lg">
            <div className="text-3xl font-bold text-primary-600 mb-2">-25%</div>
            <div className="text-lg text-text-secondary font-medium">Inflammation Reduction</div>
          </div>
        </div>
      </div>
    </div>
  );
}