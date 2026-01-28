"use client";

import { useEffect, useState, useCallback } from "react";

type Props = {
  onProgressChange?: (progress: number) => void;
};

export default function PlanLoadingScreen({ onProgressChange }: Props) {
  const [currentPhase, setCurrentPhase] = useState(0);

  const phases = [
    { 
      icon: "💜", 
      title: "Healing Score", 
      subtitle: "Based on your goals",
      score: "7.2",
      color: "bg-teal-500"
    },
    { 
      icon: "🌅", 
      title: "Morning Ritual", 
      subtitle: "Start your day with energizing breathwork, hydration protocol, and anti-inflammatory smoothie",
      tags: ["15 min", "High Impact"],
      color: "bg-orange-500"
    },
    { 
      icon: "🍽️", 
      title: "Meals Guidance", 
      subtitle: "Personalized nutrition plan with gut-healing foods, meal timing, and portion recommendations",
      tags: ["Weekdays", "Recipes"],
      color: "bg-green-500"
    },
    { 
      icon: "🌙", 
      title: "Night Routine", 
      subtitle: "Wind-down protocol with sleep optimization, magnesium timing, and relaxation techniques",
      tags: ["30 min", "Better sleep"],
      color: "bg-purple-500"
    },
    { 
      icon: "⚡", 
      title: "Energy Boosters", 
      subtitle: "Natural energy optimization with adaptogenic herbs, movement breaks, and circadian alignment",
      tags: ["Throughout day", "Increased vitality"],
      color: "bg-yellow-500"
    },
    { 
      icon: "💤", 
      title: "Sleep Tips", 
      subtitle: "Science-backed sleep hygiene, temperature optimization, and supplement timing for deep rest",
      tags: ["Nightly", "Quality rest"],
      color: "bg-blue-500"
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
      
      progress = progress >= 100 ? 100 : progress + 0.5;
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

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center shadow-xl">
          <span className="text-3xl">🤖</span>
        </div>
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">🎯</span>
        </div>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Your Custom Plan is Ready!
        </h1>
        <p className="text-xl text-text-secondary">
          Personalized just for you by EZBuddy
        </p>
      </div>

      <div className="w-full max-w-lg mb-8">
        <div className="bg-gradient-to-r from-teal-400 to-teal-600 rounded-3xl p-6 shadow-xl text-white text-center mb-6">
          <div className="flex items-center justify-center mb-2">
            <span className="text-2xl mr-2">💜</span>
            <span className="font-bold text-lg">Your Healing Score</span>
          </div>
          <div className="text-4xl font-bold mb-1">7.2<span className="text-2xl">/10</span></div>
          <p className="text-teal-100">Based on your goals</p>
          <div className="mt-3 text-sm bg-white/20 rounded-full px-3 py-1 inline-block">
            Great potential for improvement
          </div>
        </div>

        <div className="space-y-4">
          {phases.slice(1).map((phase, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl p-4 shadow-lg transition-all duration-300 ${
                index <= currentPhase ? 'scale-105 shadow-xl' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${phase.color} shadow-md flex-shrink-0`}>
                  <span className="text-xl">{phase.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-text-primary text-lg mb-1">
                    {phase.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-3">
                    {phase.subtitle}
                  </p>
                  {phase.tags && (
                    <div className="flex space-x-2">
                      {phase.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="bg-teal-100 text-teal-700 px-2 py-1 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-lg">
        <div className="bg-teal-100 rounded-3xl p-6 shadow-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">🧬</span>
            </div>
            <h3 className="font-bold text-teal-800 text-lg">Based on Science</h3>
          </div>
          
          <p className="text-teal-700 mb-4">
            Your plan is backed by peer-reviewed research from leading institutions
          </p>
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-red-600">🏥</span>
              <span className="text-teal-700">Harvard Sleep Studies - Sleep optimization research</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-blue-600">📚</span>
              <span className="text-teal-700">PubMed Inflammation Studies - Anti-inflammatory protocols</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-600">🔬</span>
              <span className="text-teal-700">NIH Digestion Research - Gut health optimization</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}