"use client";

import { useRouter } from "next/navigation";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to EZCare AI
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Your personalized healing journey starts here. We'll ask you a few questions to create your custom wellness plan.
        </p>
        <p className="text-sm text-gray-500">
          This will take about 3-5 minutes
        </p>
      </div>
      
      <div className="w-full max-w-sm space-y-4">
        <button
          onClick={() => router.push("/onboarding/gender")}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Get Started
        </button>
        
        <div className="text-center">
          <span className="text-sm text-gray-500">Already have an account? </span>
          <button
            onClick={() => router.push("/sign-in")}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}