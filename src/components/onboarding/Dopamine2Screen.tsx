"use client";

import { useEffect, useState } from "react";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function Dopamine2Screen() {
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { percentage: "80%", text: "Great news! 80% of these symptoms improve naturally", subtext: "In the first 30 days when you follow the right routine" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % stats.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [stats.length]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar with Badge */}
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-teal-200">
          <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">🤖</span>
          </div>
        </div>
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
            <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
            <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="w-full max-w-2xl mb-12">
        <div className="bg-teal-100 rounded-3xl p-8 shadow-xl text-center">
          {/* Percentage Circle */}
          <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="text-2xl font-bold text-white">{stats[currentStat].percentage}</span>
          </div>
          
          {/* Main Text */}
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            {stats[currentStat].text}
          </h2>
          
          {/* Subtext */}
          <p className="text-lg text-text-secondary">
            In the first <span className="text-cyan-600 font-bold">30 days</span> when you follow the right routine
          </p>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="w-full max-w-2xl grid grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <span className="text-2xl">🌿</span>
          </div>
          <span className="text-sm font-bold text-text-primary">Natural</span>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <span className="text-2xl">⏰</span>
          </div>
          <span className="text-sm font-bold text-text-primary">30 Days</span>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <span className="text-2xl">⚡</span>
          </div>
          <span className="text-sm font-bold text-text-primary">Proven</span>
        </div>
      </div>

      {/* Testimonial */}
      <div className="w-full max-w-2xl bg-white rounded-3xl p-6 shadow-lg">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-lg">👩</span>
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex space-x-1">
                {[1,2,3,4,5].map((star) => (
                  <span key={star} className="text-yellow-400 text-lg">⭐</span>
                ))}
              </div>
              <span className="font-bold text-text-primary">Sarah M.</span>
            </div>
            <p className="text-text-secondary italic">
              "My energy levels completely transformed in just 3 weeks. The natural approach really works!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}