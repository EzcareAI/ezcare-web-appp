"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function HeightWeightScreen() {
  const { data, updateData } = useOnboarding();
  const [selectedHeight, setSelectedHeight] = useState(data.height_cm?.toString() || "");
  const [selectedWeight, setSelectedWeight] = useState(data.weight_kg?.toString() || "");

  // Generate height options (140-200 cm)
  const heightOptions = Array.from({ length: 61 }, (_, i) => 140 + i);
  
  // Generate weight options (40-120 kg)
  const weightOptions = Array.from({ length: 81 }, (_, i) => 40 + i);

  const handleHeightChange = (height: string) => {
    setSelectedHeight(height);
    updateData({ height_cm: parseInt(height) });
  };

  const handleWeightChange = (weight: string) => {
    setSelectedWeight(weight);
    updateData({ weight_kg: parseInt(weight) });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar */}
      <div className="mb-8">
        <RobotAvatar variant="small" />
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Height & Weight
        </h1>
        <p className="text-xl text-text-secondary">
          Used to estimate your healing score and metabolic profile.
        </p>
      </div>

      {/* Height & Weight Sections */}
      <div className="w-full max-w-4xl grid grid-cols-2 gap-12 mb-16">
        {/* Height Section */}
        <div>
          <h3 className="text-2xl font-bold text-text-primary text-center mb-2">Height</h3>
          <p className="text-lg text-text-secondary text-center mb-6">centimeters</p>
          
          <div className="grid grid-cols-3 gap-3 max-h-80 overflow-y-auto bg-white/90 rounded-2xl p-6 shadow-lg">
            {heightOptions.map((height) => (
              <button
                key={height}
                onClick={() => handleHeightChange(height.toString())}
                className={`p-4 text-base rounded-xl border-2 transition-all font-medium ${
                  selectedHeight === height.toString()
                    ? 'border-primary-500 bg-primary-100 text-primary-700 shadow-md scale-105'
                    : 'border-white bg-white hover:border-primary-300 hover:shadow-sm hover:scale-102'
                }`}
              >
                {height} cm
              </button>
            ))}
          </div>
        </div>

        {/* Weight Section */}
        <div>
          <h3 className="text-2xl font-bold text-text-primary text-center mb-2">Weight</h3>
          <p className="text-lg text-text-secondary text-center mb-6">kilograms</p>
          
          <div className="grid grid-cols-3 gap-3 max-h-80 overflow-y-auto bg-white/90 rounded-2xl p-6 shadow-lg">
            {weightOptions.map((weight) => (
              <button
                key={weight}
                onClick={() => handleWeightChange(weight.toString())}
                className={`p-4 text-base rounded-xl border-2 transition-all font-medium ${
                  selectedWeight === weight.toString()
                    ? 'border-primary-500 bg-primary-100 text-primary-700 shadow-md scale-105'
                    : 'border-white bg-white hover:border-primary-300 hover:shadow-sm hover:scale-102'
                }`}
              >
                {weight} kg
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}