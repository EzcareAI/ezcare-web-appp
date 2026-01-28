"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/onboarding/welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-dvh bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl font-bold text-blue-600 mb-4">
          EZCare AI
        </div>
        <div className="text-sm text-gray-500">
          Your personalized health journey
        </div>
      </div>
    </div>
  );
}