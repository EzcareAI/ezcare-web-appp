"use client";

import { useRouter } from "next/navigation";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-teal-50 to-green-100 flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Robot Avatar in Card */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-xl">
          <RobotAvatar variant="default" />
        </div>
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text-primary">EZCare AI</h1>
        </div>

        {/* Welcome Content */}
        <div className="text-center max-w-sm mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Welcome to EZCare AI
          </h2>
          <p className="text-lg text-text-secondary mb-6 leading-relaxed">
            Your Natural Healing Companion.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center shadow-md">
                <svg className="w-4 h-4 text-white font-bold" fill="currentColor" viewBox="0 0 8 8">
                  <path d="M6.564.75l-3.59 3.612-1.538-1.55L0 4.26l2.974 2.99L8 2.193z"/>
                </svg>
              </div>
              <span className="font-bold text-text-primary">Clinically Trusted</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center shadow-md">
                <svg className="w-4 h-4 text-white font-bold" fill="currentColor" viewBox="0 0 8 8">
                  <path d="M6.564.75l-3.59 3.612-1.538-1.55L0 4.26l2.974 2.99L8 2.193z"/>
                </svg>
              </div>
              <span className="font-bold text-text-primary">100% Natural</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="w-full max-w-sm space-y-4">
          <button
            onClick={() => router.push("/onboarding/gender")}
            className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 text-white py-5 px-8 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-200"
          >
            Get Started
          </button>
          
          {/* Sign In Link */}
          <div className="text-center">
            <span className="text-sm text-text-primary font-medium">Already have an account? </span>
            <button
              onClick={() => router.push("/sign-in")}
              className="text-sm text-primary-800 hover:text-primary-900 font-bold underline transition-colors"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}