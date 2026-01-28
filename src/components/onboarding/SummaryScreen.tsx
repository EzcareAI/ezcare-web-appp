"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useOnboarding } from "@/contexts/OnboardingContext";
import { featuredSources, sourceInfo } from "@/lib/science-links";

export default function SummaryScreen() {
  const router = useRouter();
  const { data } = useOnboarding();

  const handleFinish = async () => {
    // Save to Supabase with completed flag
    try {
      await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          answers: data,
          completed: true // Mark as completed
        }),
      });
    } catch (error) {
      console.error('Error saving final onboarding:', error);
    }
    
    // Also save to localStorage as backup
    localStorage.setItem('ezcare_onboarding', JSON.stringify(data));
    
    // Redirect to paywall
    router.push("/paywall");
  };

  const getSummaryData = () => {
    const age = data.birthdate ? new Date().getFullYear() - new Date(data.birthdate).getFullYear() : null;
    const bmi = data.height_cm && data.weight_kg 
      ? (data.weight_kg / Math.pow(data.height_cm / 100, 2)).toFixed(1)
      : null;

    return {
      age,
      bmi,
      mainGoal: data.main_goal,
      priorityGoal: data.priority_goal,
      stressLevel: data.stress_level,
      sleepQuality: data.sleep_quality,
      symptoms: data.symptoms?.length || 0,
      dietType: data.diet_type,
      activityLevel: data.activity_level
    };
  };

  const summary = getSummaryData();

  const getGoalLabel = (goal: string) => {
    const labels: { [key: string]: string } = {
      energy: "Boost Energy",
      sleep: "Better Sleep",
      stress: "Reduce Stress",
      weight: "Healthy Weight",
      longevity: "Longevity"
    };
    return labels[goal] || goal;
  };

  const getActivityLabel = (level: string) => {
    const labels: { [key: string]: string } = {
      sedentary: "Sedentary",
      light: "Light Activity",
      moderate: "Moderate Activity",
      active: "Very Active",
      athlete: "Athlete"
    };
    return labels[level] || level;
  };

  const getDietLabel = (diet: string) => {
    const labels: { [key: string]: string } = {
      balanced: "Balanced Diet",
      "plant-based": "Plant-Based",
      "high-protein": "High Protein",
      "low-carb": "Low Carb",
      other: "Custom Diet"
    };
    return labels[diet] || diet;
  };

  return (
    <div className="min-h-dvh bg-linear-to-br from-blue-50 to-purple-50 px-6 py-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
            Your Personalized Healing Plan is Ready!
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            Based on your unique profile, we've created a customized wellness journey
          </p>
        </div>

        {/* Profile Summary */}
        <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-6 text-xl">Your Health Profile</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            {summary.age && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{summary.age}</div>
                <div className="text-sm text-gray-600">Years Old</div>
              </div>
            )}
            {summary.bmi && (
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{summary.bmi}</div>
                <div className="text-sm text-gray-600">BMI</div>
              </div>
            )}
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{summary.sleepQuality}/5</div>
              <div className="text-sm text-gray-600">Sleep Quality</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{summary.stressLevel}/5</div>
              <div className="text-sm text-gray-600">Stress Level</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700 font-medium">Primary Goal:</span>
              <span className="font-bold text-gray-900 text-lg">{getGoalLabel(summary.mainGoal || '')}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700 font-medium">Activity Level:</span>
              <span className="font-bold text-gray-900 text-lg">{getActivityLabel(summary.activityLevel || '')}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700 font-medium">Diet Type:</span>
              <span className="font-bold text-gray-900 text-lg">{getDietLabel(summary.dietType || '')}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-700 font-medium">Symptoms Tracked:</span>
              <span className="font-bold text-gray-900 text-lg">{summary.symptoms}</span>
            </div>
          </div>
        </div>

        {/* Plan Preview (Blurred) */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm relative overflow-hidden">
          <h3 className="font-semibold text-gray-900 mb-4">Your Healing Plan Preview</h3>
          
          <div className="space-y-4 filter blur-sm">
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="font-medium text-green-800 mb-2">🌱 Daily Habits</div>
              <div className="text-sm text-green-700">
                • Morning meditation (5 minutes)
                • Hydration tracking with smart reminders
                • Personalized meal timing optimization
              </div>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="font-medium text-blue-800 mb-2">📊 Weekly Goals</div>
              <div className="text-sm text-blue-700">
                • Sleep quality improvement protocol
                • Stress reduction techniques
                • Energy optimization strategies
              </div>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="font-medium text-purple-800 mb-2">🎯 Monthly Milestones</div>
              <div className="text-sm text-purple-700">
                • Healing score targets
                • Symptom reduction goals
                • Lifestyle transformation markers
              </div>
            </div>
          </div>

          {/* Unlock Overlay */}
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl mb-2">🔒</div>
              <div className="font-semibold text-gray-900 mb-1">Unlock Your Full Plan</div>
              <div className="text-sm text-gray-600">Start your free trial to access everything</div>
            </div>
          </div>
        </div>

        {/* Science References */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Backed by Science</h3>
            <Link
              href="/science"
              className="text-sm font-medium text-[#00BCD4] hover:text-[#00ACC1] transition-colors"
            >
              View All Sources →
            </Link>
          </div>
          <div className="space-y-3">
            {featuredSources.map((source) => {
              const info = sourceInfo[source.source];
              return (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 hover:border-[#00BCD4] hover:bg-[#E0F7FA]/30 transition-all group"
                >
                  <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-medium ${info.color}`}>
                    {info.icon} {info.name}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 font-medium group-hover:text-[#00BCD4] transition-colors">
                      {source.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                      {source.description}
                    </p>
                  </div>
                  <svg 
                    className="w-4 h-4 text-gray-400 group-hover:text-[#00BCD4] transition-colors shrink-0 mt-0.5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <Link
              href="/science"
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#00BCD4] transition-colors"
            >
              <span>📚</span>
              <span>Explore {30}+ peer-reviewed studies from Harvard, PubMed & NIH</span>
            </Link>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleFinish}
          className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
        >
          Start Your Free Trial
        </button>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            7-day free trial • Cancel anytime • No commitment
          </p>
        </div>
      </div>
    </div>
  );
}