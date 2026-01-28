"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function GenderScreen() {
  const { data, updateData } = useOnboarding();
  const [selectedGender, setSelectedGender] = useState(data.gender || "");

  const handleGenderSelect = (gender: string) => {
    setSelectedGender(gender);
    updateData({ gender });
  };

  const genderOptions = [
    {
      id: "female",
      label: "Female",
      description: "Tailored for women's health",
      icon: "♀",
      bgColor: "bg-pink-100",
      iconColor: "text-pink-600",
      borderColor: "border-pink-300"
    },
    {
      id: "male", 
      label: "Male",
      description: "Tailored for men's health",
      icon: "♂",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      borderColor: "border-blue-300"
    },
    {
      id: "other",
      label: "Other / Prefer not to say",
      description: "Personalized approach",
      icon: "○",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      borderColor: "border-purple-300"
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar */}
      <div className="mb-8">
        <RobotAvatar variant="small" />
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          What's your gender?
        </h1>
        <p className="text-xl text-text-secondary">
          This helps EZBuddy better tailor your healing plan.
        </p>
      </div>

      {/* Gender Options */}
      <div className="w-full max-w-lg space-y-4">
        {genderOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => handleGenderSelect(option.id)}
            className={`w-full p-6 rounded-3xl border-3 transition-all duration-200 ${
              selectedGender === option.id
                ? 'border-primary-500 bg-white shadow-xl scale-105'
                : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex items-center space-x-6">
              {/* Icon */}
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center ${option.bgColor} ${option.borderColor} border-2`}>
                <span className={`text-3xl ${option.iconColor}`}>{option.icon}</span>
              </div>
              
              {/* Content */}
              <div className="flex-1 text-left">
                <div className="font-bold text-text-primary text-2xl">
                  {option.label}
                </div>
                <div className="text-text-secondary text-lg">
                  {option.description}
                </div>
              </div>
              
              {/* Radio Button */}
              <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center ${
                selectedGender === option.id
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {selectedGender === option.id && (
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}