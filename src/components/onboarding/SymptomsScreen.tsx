"use client";

import { useState } from "react";
import { useOnboarding } from "@/contexts/OnboardingContext";
import RobotAvatar from "@/components/ui/RobotAvatar";

export default function SymptomsScreen() {
  const { data, updateData } = useOnboarding();
  const [symptoms, setSymptoms] = useState<string[]>(data.symptoms || []);

  const toggleSymptom = (symptom: string) => {
    const newSymptoms = symptoms.includes(symptom) 
      ? symptoms.filter(s => s !== symptom)
      : [...symptoms, symptom];
    
    setSymptoms(newSymptoms);
    updateData({ symptoms: newSymptoms });
  };

  const symptomOptions = [
    { value: "bloating", label: "Bloating", emoji: "🔴", iconBg: "bg-orange-100" },
    { value: "poor_digestion", label: "Poor digestion", emoji: "💊", iconBg: "bg-yellow-100" },
    { value: "low_energy", label: "Low energy", emoji: "🔋", iconBg: "bg-red-100" },
    { value: "brain_fog", label: "Brain fog", emoji: "🧠", iconBg: "bg-purple-100" },
    { value: "anxiety", label: "Anxiety / stress", emoji: "💗", iconBg: "bg-pink-100" },
    { value: "poor_sleep", label: "Poor sleep", emoji: "🌙", iconBg: "bg-blue-100" },
    { value: "joint_pain", label: "Joint pain", emoji: "🦴", iconBg: "bg-green-100" },
    { value: "skin_issues", label: "Skin issues", emoji: "🖐️", iconBg: "bg-teal-100" },
    { value: "inflammation", label: "Inflammation", emoji: "🔥", iconBg: "bg-red-100" },
    { value: "weight_issues", label: "Weight issues", emoji: "⚖️", iconBg: "bg-blue-100" },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
      {/* Robot Avatar with Badge */}
      <div className="relative mb-8">
        <RobotAvatar variant="small" />
        <div className="absolute -top-2 -right-2 w-10 h-10 bg-green-600 rounded-full flex items-center justify-center shadow-lg">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          What symptoms are you currently experiencing?
        </h1>
        <p className="text-xl text-text-secondary">
          Select all that apply to personalize your natural healing plan
        </p>
      </div>

      {/* Symptoms Grid */}
      <div className="w-full max-w-2xl grid grid-cols-2 gap-4 mb-8">
        {symptomOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => toggleSymptom(option.value)}
            className={`p-6 rounded-3xl border-3 transition-all duration-200 ${
              symptoms.includes(option.value)
                ? 'border-primary-500 bg-white shadow-xl scale-105'
                : 'border-white/50 bg-white/80 hover:border-primary-300 hover:shadow-lg hover:scale-102'
            }`}
          >
            <div className="flex flex-col items-center space-y-3">
              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${option.iconBg} border-2 border-primary-200`}>
                <span className="text-2xl">{option.emoji}</span>
              </div>
              
              {/* Label */}
              <div className="font-bold text-text-primary text-lg text-center">
                {option.label}
              </div>
              
              {/* Checkbox */}
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                symptoms.includes(option.value)
                  ? 'border-primary-500 bg-primary-500'
                  : 'border-gray-400'
              }`}>
                {symptoms.includes(option.value) && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M6.564.75l-3.59 3.612-1.538-1.55L0 4.26l2.974 2.99L8 2.193z"/>
                  </svg>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Selection Counter */}
      <div className="text-center mb-8">
        <p className="text-lg text-text-secondary">
          {symptoms.length === 0 
            ? "Select symptoms that apply to you" 
            : `${symptoms.length} symptom${symptoms.length > 1 ? 's' : ''} selected`
          }
        </p>
      </div>

      {/* Info Box */}
      <div className="w-full max-w-2xl bg-blue-100 rounded-3xl p-6 shadow-lg">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-lg">🌿</span>
          </div>
          <div>
            <h3 className="font-bold text-blue-800 text-lg mb-2">Natural approach:</h3>
            <p className="text-blue-700">
              We'll create a personalized plan using nutrition, herbs, and lifestyle changes to address your specific symptoms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}