"use client";

import { useEffect, useState, useCallback } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";

type Props = {
  onProgressChange?: (progress: number) => void;
};

export default function Dopamine3Screen({ onProgressChange }: Props) {
  const { data } = useOnboarding();

  const progressCallback = useCallback((newProgress: number) => {
    if (onProgressChange) {
      onProgressChange(newProgress);
    }
  }, [onProgressChange]);

  useEffect(() => {
    let isMounted = true;
    let progress = 0;
    
    const timer = setInterval(() => {
      if (!isMounted) return;
      
      progress = progress >= 100 ? 100 : progress + 1;
      
      if (isMounted) {
        progressCallback(progress);
      }
      
      if (progress >= 100) {
        clearInterval(timer);
      }
    }, 30);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, [progressCallback]);

  const getPersonalizedGoals = () => {
    const goals = [];
    
    if (data.main_goal === "energy") {
      goals.push("3x more daily energy");
    }
    if (data.main_goal === "sleep") {
      goals.push("90% better sleep quality");
    }
    if (data.main_goal === "stress") {
      goals.push("70% less daily stress");
    }
    if (data.main_goal === "weight") {
      goals.push("Optimal weight maintenance");
    }
    if (data.main_goal === "inflammation") {
      goals.push("Reduce inflammation by 80%");
    }

    if (data.symptoms?.includes("anxiety")) {
      goals.push("Reduce anxiety by 80%");
    }
    if (data.symptoms?.includes("poor_sleep")) {
      goals.push("Fall asleep in under 10 minutes");
    }

    return goals.length > 0 ? goals : ["Improved overall wellness", "Better daily habits", "Enhanced quality of life"];
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center shadow-xl">
          <span className="text-3xl">💪</span>
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">💰</span>
        </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Your plan is working already
        </h1>
        <p className="text-xl text-text-secondary">
          You're much closer to your goals than you think.
        </p>
      </div>

      <div className="w-full max-w-lg mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-text-primary text-lg">Healing Score Progress</h3>
            <div className="bg-green-100 px-3 py-1 rounded-full">
              <span className="text-green-600 font-bold text-sm">↗ +32%</span>
            </div>
          </div>
          
          <div className="relative h-32 mb-4">
            <svg className="w-full h-full" viewBox="0 0 300 120">
              <defs>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#1DE9B6" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              
              <path
                d="M0,80 Q75,60 150,50 T300,20"
                stroke="url(#gradient)"
                strokeWidth="3"
                fill="none"
              />
              
              <path
                d="M0,80 Q75,60 150,50 T300,20 L300,120 L0,120 Z"
                fill="url(#areaGradient)"
              />
              
              <circle cx="300" cy="20" r="4" fill="#1DE9B6" />
            </svg>
            
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500">
              <span>Day 1</span>
              <span>Day 2</span>
              <span>Day 3</span>
              <span>Day 4</span>
              <span>Day 5</span>
              <span>Day 6</span>
              <span>Day 7</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">7</div>
              <div className="text-sm text-gray-600">Days Active</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600 mb-1">85%</div>
              <div className="text-sm text-gray-600">Completion</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600 mb-1">12</div>
              <div className="text-sm text-gray-600">Milestones</div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-lg">
        <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-3xl p-6 shadow-xl text-center text-white">
          <div className="flex items-center justify-center mb-3">
            <span className="text-2xl mr-2">💜</span>
            <span className="font-bold text-xl">Keep Going!</span>
          </div>
          <p className="text-lg opacity-90">
            Your body is responding beautifully to natural healing. Every small step is creating lasting change.
          </p>
        </div>
      </div>
    </div>
  );
}