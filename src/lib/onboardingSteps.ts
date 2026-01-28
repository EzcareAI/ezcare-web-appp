export type OnboardingStep = {
  slug: string;       
  label: string;       
  progressIndex: number; 
};

export const ONBOARDING_STEPS: OnboardingStep[] = [
  { slug: "splash", label: "Splash", progressIndex: 0 },
  { slug: "welcome", label: "Welcome", progressIndex: 1 },
  { slug: "gender", label: "Gender", progressIndex: 2 },
  { slug: "birthdate", label: "Birthdate", progressIndex: 3 },
  { slug: "height-weight", label: "Height & Weight", progressIndex: 4 },
  { slug: "activity", label: "Activity Level", progressIndex: 5 },
  { slug: "dopamine-1", label: "Dopamine #1", progressIndex: 6 },
  { slug: "sleep", label: "Sleep Quality", progressIndex: 7 },
  { slug: "stress", label: "Stress Level", progressIndex: 8 },
  { slug: "symptoms", label: "Current Symptoms", progressIndex: 9 },
  { slug: "dopamine-2", label: "Dopamine #2", progressIndex: 10 },
  { slug: "main-goal", label: "Main Health Goal", progressIndex: 11 },
  { slug: "priority-goal", label: "Priority Goal", progressIndex: 12 },
  { slug: "blockers", label: "What’s Blocking You", progressIndex: 13 },
  { slug: "diet", label: "Diet Type", progressIndex: 14 },
  { slug: "dopamine-3", label: "Dopamine #3", progressIndex: 15 },
  { slug: "preparing", label: "Preparing Your Plan", progressIndex: 16 },
  { slug: "enable-guidance", label: "Enable Daily Guidance", progressIndex: 17 },
  { slug: "referral", label: "Referral Code", progressIndex: 18 },
  { slug: "plan-loading", label: "Healing Plan Loading", progressIndex: 19 },
  { slug: "summary", label: "Personalized Summary", progressIndex: 20 },
];

export const TOTAL_PROGRESS_STEPS = ONBOARDING_STEPS.length - 1; // 0..20

export function getStepIndex(slug: string) {
  return ONBOARDING_STEPS.findIndex((s) => s.slug === slug);
}

export function getNextSlug(currentSlug: string) {
  const i = getStepIndex(currentSlug);
  if (i < 0) return ONBOARDING_STEPS[0].slug;
  return ONBOARDING_STEPS[Math.min(i + 1, ONBOARDING_STEPS.length - 1)].slug;
}

export function getPrevSlug(currentSlug: string) {
  const i = getStepIndex(currentSlug);
  if (i <= 0) return ONBOARDING_STEPS[0].slug;
  return ONBOARDING_STEPS[Math.max(i - 1, 0)].slug;
}