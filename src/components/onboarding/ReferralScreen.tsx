"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function ReferralScreen() {
  const { data, updateData } = useOnboarding();
  const [referralCode, setReferralCode] = useState(data.referral_code || "");

  const handleCodeChange = (code: string) => {
    const newCode = code.toUpperCase();
    setReferralCode(newCode);
    updateData({ referral_code: newCode.trim() });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar with Gift Badge */}
      <div className="relative mb-8">
        <RobotAvatar variant="small" />
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-white text-lg">🎁</span>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Got a referral code?
        </h1>
        <p className="text-xl text-text-secondary mb-2">
          Unlock exclusive benefits and
        </p>
        <p className="text-xl text-text-secondary">
          bonus features with a friend's referral code.
        </p>
      </div>

      {/* Referral Benefits */}
      <div className="w-full max-w-lg mb-8">
        <div className="bg-green-100 rounded-3xl p-6 shadow-lg">
          <h3 className="font-bold text-green-800 text-xl text-center mb-4">Referral Benefits</h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">👑</span>
              </div>
              <div>
                <div className="font-bold text-green-800">7-day Premium Trial</div>
                <div className="text-green-700 text-sm">Access all advanced features</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">🤖</span>
              </div>
              <div>
                <div className="font-bold text-blue-800">AI Personalization+</div>
                <div className="text-blue-700 text-sm">Enhanced health insights</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">👥</span>
              </div>
              <div>
                <div className="font-bold text-purple-800">Community Access</div>
                <div className="text-purple-700 text-sm">Connect with health enthusiasts</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Input Field */}
      <div className="w-full max-w-lg mb-8">
        <label className="block text-lg font-semibold text-text-primary mb-4 text-center">
          Enter referral code (optional)
        </label>
        
        <div className="relative">
          <input
            type="text"
            value={referralCode}
            onChange={(e) => handleCodeChange(e.target.value)}
            placeholder="e.g., HEALTH2024"
            className="w-full p-6 rounded-3xl border-3 border-white/50 bg-white/80 text-xl text-center font-bold tracking-wider uppercase focus:border-primary-500 focus:outline-none focus:shadow-xl transition-all"
            maxLength={12}
          />
          <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
            <span className="text-2xl">🎫</span>
          </div>
        </div>
        
        {referralCode && (
          <div className="mt-4 text-center p-4 bg-green-100 rounded-2xl">
            <span className="text-green-700 font-bold">✅ Code applied successfully!</span>
          </div>
        )}
      </div>
    </div>
  );
}