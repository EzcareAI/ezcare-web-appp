"use client";

import { useEffect, useState, useCallback } from "react";

type Props = {
  onProgressChange?: (progress: number) => void;
};

export default function PreparingScreen({ onProgressChange }: Props) {
  const [currentPhase, setCurrentPhase] = useState(0);

  const phases = [
    { 
      icon: "💜", 
      title: "Healing Score", 
      subtitle: "Analyzing your health data",
      color: "bg-purple-500"
    },
    { 
      icon: "🔥", 
      title: "Anti-inflammatory plan", 
      subtitle: "Creating your custom protocol",
      color: "bg-orange-500"
    },
    { 
      icon: "⚡", 
      title: "Energy boosters", 
      subtitle: "Optimizing natural vitality",
      color: "bg-yellow-500"
    },
    { 
      icon: "🌿", 
      title: "Digestive optimization", 
      subtitle: "Balancing gut health",
      color: "bg-green-500"
    },
    { 
      icon: "🌙", 
      title: "Sleep ritual", 
      subtitle: "Designing restorative rest",
      color: "bg-purple-500"
    },
    { 
      icon: "💧", 
      title: "Detox routine", 
      subtitle: "Cleansing and renewal",
      color: "bg-teal-500"
    },
  ];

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
      
      progress = progress + 1;
      const phaseIndex = Math.floor((progress / 100) * phases.length);
      
      if (isMounted) {
        setCurrentPhase(Math.min(phaseIndex, phases.length - 1));
        progressCallback(progress);
      }
      
      if (progress >= 100) {
        clearInterval(timer);
      }
    }, 50);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, [phases.length, progressCallback]);

  const progress = Math.min(currentPhase * (100 / phases.length) + (100 / phases.length), 100);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center shadow-xl">
          <span className="text-3xl">🤖</span>
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">✏️</span>
        </div>
        <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">💜</span>
        </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          EZBuddy is preparing your natural healing plan...
        </h1>
      </div>

      <div className="relative w-32 h-32 mb-12">
        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="50"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="60"
            cy="60"
            r="50"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 50}`}
            strokeDashoffset={`${2 * Math.PI * 50 * (1 - progress / 100)}`}
            className="transition-all duration-300"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00E5FF" />
              <stop offset="100%" stopColor="#1DE9B6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-teal-600">{progress}%</span>
        </div>
      </div>

      <div className="w-full max-w-lg space-y-4 mb-8">
        {phases.map((phase, index) => (
          <div
            key={index}
            className={`flex items-center space-x-4 p-4 rounded-3xl transition-all duration-300 ${
              index <= currentPhase
                ? 'bg-white shadow-lg scale-105'
                : 'bg-white/50'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${phase.color} shadow-md`}>
              <span className="text-xl">{phase.icon}</span>
            </div>
            <div className="flex-1">
              <div className="font-bold text-text-primary text-lg">
                {phase.title}
              </div>
              <div className="text-text-secondary text-sm">
                {phase.subtitle}
              </div>
            </div>
            <div className="w-6 h-6 rounded-full flex items-center justify-center">
              {index < currentPhase ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
              ) : index === currentPhase ? (
                <div className="w-6 h-6 border-3 border-teal-500 rounded-full animate-spin">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                </div>
              ) : (
                <div className="w-6 h-6 border-2 border-gray-300 rounded-full"></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {progress === 100 && (
        <div className="w-full max-w-lg bg-green-100 rounded-3xl p-6 shadow-lg text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">✓</span>
          </div>
          <h3 className="font-bold text-green-800 text-xl mb-2">Plan Ready!</h3>
          <p className="text-green-700">
            Your personalized natural healing journey is about to begin
          </p>
        </div>
      )}
    </div>
  );
}