"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function DietScreen() {
  const { data, updateData } = useOnboarding();
  const [dietType, setDietType] = useState(data.diet_type || "");

  const handleDietSelect = (diet: string) => {
    setDietType(diet);
    updateData({ diet_type: diet });
  };

  const diets = [
    { 
      value: "classic", 
      label: "Classic", 
      description: "Balanced omnivore diet",
      emoji: "🍽️",
      iconBg: "bg-orange-100"
    },
    { 
      value: "vegetarian", 
      label: "Vegetarian", 
      description: "No meat, includes dairy & eggs",
      emoji: "🌿",
      iconBg: "bg-green-100"
    },
    { 
      value: "vegan", 
      label: "Vegan", 
      description: "Plant-based only",
      emoji: "🌱",
      iconBg: "bg-teal-100"
    },
    { 
      value: "pescatarian", 
      label: "Pescatarian", 
      description: "Fish & seafood included",
      emoji: "🐟",
      iconBg: "bg-blue-100"
    },
    { 
      value: "gluten-free", 
      label: "Gluten-free", 
      description: "No wheat, barley, or rye",
      emoji: "🌾",
      iconBg: "bg-yellow-100"
    },
    { 
      value: "carnivore", 
      label: "Carnivore", 
      description: "Animal products only",
      emoji: "🥩",
      iconBg: "bg-red-100"
    },
    { 
      value: "mediterranean", 
      label: "Mediterranean", 
      description: "Olive oil, fish, whole grains",
      emoji: "🫒",
      iconBg: "bg-purple-100"
    },
    { 
      value: "keto", 
      label: "Keto-ish", 
      description: "Low carb, high fat",
      emoji: "🥑",
      iconBg: "bg-green-100"
    },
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
          What's your diet type?
        </h1>
        <p className="text-xl text-text-secondary">
          Choose the one that fits you best
        </p>
      </div>

      {/* Diet Options Grid */}
      <div className="w-full max-w-2xl grid grid-cols-2 gap-4">
        {diets.map((diet) => (
          <button
            key={diet.value}
            onClick={() => handleDietSelect(diet.value)}
            className={`p-6 rounded-3xl border-3 transition-all duration-200 ${
              dietType === diet.value
                ? 'border-primary-500 bg-white shadow-xl scale-105'
                : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-4">
              {/* Icon */}
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center ${diet.iconBg} border-2 border-primary-200`}>
                <span className="text-3xl">{diet.emoji}</span>
              </div>
              
              {/* Content */}
              <div className="text-center">
                <div className="font-bold text-text-primary text-xl mb-1">
                  {diet.label}
                </div>
                <div className="text-text-secondary text-sm">
                  {diet.description}
                </div>
              </div>
              
              {/* Radio Button */}
              <div className={`w-8 h-8 rounded-full border-3 flex items-center justify-center ${
                dietType === diet.value
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {dietType === diet.value && (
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