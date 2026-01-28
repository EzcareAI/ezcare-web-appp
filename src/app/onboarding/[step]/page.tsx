"use client";

import { useMemo, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import OnboardingShell from "@/components/OnboardingShell";
import { OnboardingProvider, useOnboarding } from "@/contexts/OnboardingContext";
import {
  ONBOARDING_STEPS,
  TOTAL_PROGRESS_STEPS,
  getNextSlug,
  getPrevSlug,
  getStepIndex,
} from "@/lib/onboardingSteps";

// Import screen components
import SplashScreen from "@/components/onboarding/SplashScreen";
import WelcomeScreen from "@/components/onboarding/WelcomeScreen";
import GenderScreen from "@/components/onboarding/GenderScreen";
import BirthdateScreen from "@/components/onboarding/BirthdateScreen";
import HeightWeightScreen from "@/components/onboarding/HeightWeightScreen";
import ActivityScreen from "@/components/onboarding/ActivityScreen";
import Dopamine1Screen from "@/components/onboarding/Dopamine1Screen";
import SleepScreen from "@/components/onboarding/SleepScreen";
import StressScreen from "@/components/onboarding/StressScreen";
import SymptomsScreen from "@/components/onboarding/SymptomsScreen";
import Dopamine2Screen from "@/components/onboarding/Dopamine2Screen";
import MainGoalScreen from "@/components/onboarding/MainGoalScreen";
import PriorityGoalScreen from "@/components/onboarding/PriorityGoalScreen";
import BlockersScreen from "@/components/onboarding/BlockersScreen";
import DietScreen from "@/components/onboarding/DietScreen";
import Dopamine3Screen from "@/components/onboarding/Dopamine3Screen";
import PreparingScreen from "@/components/onboarding/PreparingScreen";
import EnableGuidanceScreen from "@/components/onboarding/EnableGuidanceScreen";
import ReferralScreen from "@/components/onboarding/ReferralScreen";
import PlanLoadingScreen from "@/components/onboarding/PlanLoadingScreen";
import SummaryScreen from "@/components/onboarding/SummaryScreen";

function OnboardingStepContent() {
  const params = useParams<{ step: string }>();
  const router = useRouter();
  const stepSlug = params.step;
  const { data } = useOnboarding();
  const [dopamine3Progress, setDopamine3Progress] = useState(0);
  const [preparingProgress, setPreparingProgress] = useState(0);
  const [planLoadingProgress, setPlanLoadingProgress] = useState(0);

  // Stable callback functions
  const handleDopamine3Progress = useCallback((progress: number) => {
    setDopamine3Progress(progress);
  }, []);

  const handlePreparingProgress = useCallback((progress: number) => {
    setPreparingProgress(progress);
  }, []);

  const handlePlanLoadingProgress = useCallback((progress: number) => {
    setPlanLoadingProgress(progress);
  }, []);

  const step = useMemo(() => {
    const i = getStepIndex(stepSlug);
    return i >= 0 ? ONBOARDING_STEPS[i] : null;
  }, [stepSlug]);

  if (!step) {
    router.replace("/onboarding/welcome");
    return null;
  }

  const idx = step.progressIndex;
  const progress = TOTAL_PROGRESS_STEPS === 0 ? 0 : idx / TOTAL_PROGRESS_STEPS;

  const prevSlug = getPrevSlug(stepSlug);
  const nextSlug = getNextSlug(stepSlug);

  const canGoBack = idx > 1; 
  const handleBack = () => router.push(`/onboarding/${prevSlug}`);
  const handleNext = () => {
    // Validate required data before proceeding
    if (isNextDisabled()) return;
    router.push(`/onboarding/${nextSlug}`);
  };

  // Check if Continue button should be disabled
  const isNextDisabled = () => {
    switch (stepSlug) {
      case "gender":
        return !data.gender;
      case "birthdate":
        return !data.birthdate;
      case "height-weight":
        return !data.height_cm || !data.weight_kg;
      case "activity":
        return !data.activity_level;
      case "dopamine-1":
        return false; // Auto-advance when animation completes
      case "sleep":
        return !data.sleep_quality;
      case "stress":
        return !data.stress_level; // NO SKIP
      case "symptoms":
        return false; // NO SKIP but can be empty array
      case "dopamine-2":
        return false; // Auto-advance
      case "main-goal":
        return !data.main_goal;
      case "priority-goal":
        return !data.priority_goal;
      case "blockers":
        return !data.blocker;
      case "diet":
        return !data.diet_type;
      case "dopamine-3":
        return dopamine3Progress < 100; // Disabled until progress reaches 100%
      case "preparing":
        return preparingProgress < 100; // Disabled until progress reaches 100%
      case "enable-guidance":
        return false; // Always can continue
      case "referral":
        return false; // Optional field
      case "plan-loading":
        return planLoadingProgress < 100; // Disabled until progress reaches 100%
      default:
        return false;
    }
  };

  // Render screen content based on step
  const renderScreenContent = () => {
    switch (stepSlug) {
      case "gender":
        return <GenderScreen />;
      case "birthdate":
        return <BirthdateScreen />;
      case "height-weight":
        return <HeightWeightScreen />;
      case "activity":
        return <ActivityScreen />;
      case "dopamine-1":
        return <Dopamine1Screen />;
      case "sleep":
        return <SleepScreen />;
      case "stress":
        return <StressScreen />;
      case "symptoms":
        return <SymptomsScreen />;
      case "dopamine-2":
        return <Dopamine2Screen />;
      case "main-goal":
        return <MainGoalScreen />;
      case "priority-goal":
        return <PriorityGoalScreen />;
      case "blockers":
        return <BlockersScreen />;
      case "diet":
        return <DietScreen />;
      case "dopamine-3":
        return <Dopamine3Screen onProgressChange={handleDopamine3Progress} />;
      case "preparing":
        return <PreparingScreen onProgressChange={handlePreparingProgress} />;
      case "enable-guidance":
        return <EnableGuidanceScreen />;
      case "referral":
        return <ReferralScreen />;
      case "plan-loading":
        return <PlanLoadingScreen onProgressChange={handlePlanLoadingProgress} />;
      default:
        return (
          <div className="mt-4 rounded-xl border border-black/10 p-4 text-sm text-black/70">
            Placeholder content for <b>{stepSlug}</b>.
            <br />
            (Implement the actual onboarding step UI here.)
          </div>
        );
    }
  };

  return (
    <OnboardingShell
      title={step.label}
      progress={progress}
      canGoBack={canGoBack}
      onBack={handleBack}
      onNext={handleNext}
      nextLabel={stepSlug === "referral" ? "Submit Code" : stepSlug === "summary" ? "Finish" : "Continue"}
      nextDisabled={isNextDisabled()}
    >
      {renderScreenContent()}
    </OnboardingShell>
  );
}

export default function OnboardingStepPage() {
  const params = useParams<{ step: string }>();
  const stepSlug = params.step;

  // Special handling for splash and welcome screens (no shell)
  if (stepSlug === "splash") {
    return <SplashScreen />;
  }

  if (stepSlug === "welcome") {
    return <WelcomeScreen />;
  }

  if (stepSlug === "summary") {
    return (
      <OnboardingProvider>
        <SummaryScreen />
      </OnboardingProvider>
    );
  }

  return (
    <OnboardingProvider>
      <OnboardingStepContent />
    </OnboardingProvider>
  );
}