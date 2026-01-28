"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from "react";

export type OnboardingData = {
  // Basic info
  gender?: string;
  birthdate?: string;
  height_cm?: number;
  weight_kg?: number;
  activity_level?: string;
  
  // Health metrics
  sleep_quality?: number;
  stress_level?: number;
  symptoms?: string[];
  
  // Goals & preferences
  main_goal?: string;
  priority_goal?: string;
  blocker?: string;
  diet_type?: string;
  
  // Settings
  daily_guidance_opt_in?: boolean;
  referral_code?: string;
};

type OnboardingContextType = {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
  resetData: () => void;
  isLoading: boolean;
  isSaving: boolean;
  lastSaved: Date | null;
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load saved onboarding data on mount
  useEffect(() => {
    async function loadOnboardingData() {
      try {
        const res = await fetch('/api/onboarding');
        if (res.ok) {
          const { data: savedData } = await res.json();
          if (savedData?.answers) {
            setData(savedData.answers);
            setLastSaved(savedData.updated_at ? new Date(savedData.updated_at) : null);
          }
        }
      } catch (error) {
        console.error('Error loading onboarding data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadOnboardingData();
  }, []);

  // Autosave function with debounce
  const saveToSupabase = useCallback(async (dataToSave: OnboardingData) => {
    try {
      setIsSaving(true);
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          answers: dataToSave,
          completed: false // Mark as completed only on final submit
        }),
      });

      if (res.ok) {
        setLastSaved(new Date());
      } else {
        console.error('Failed to save onboarding data');
      }
    } catch (error) {
      console.error('Error saving onboarding data:', error);
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateData = useCallback((updates: Partial<OnboardingData>) => {
    setData(prev => {
      const newData = { ...prev, ...updates };
      
      // Debounced autosave - save 2 seconds after last update
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      
      saveTimeoutRef.current = setTimeout(() => {
        saveToSupabase(newData);
      }, 2000);
      
      return newData;
    });
  }, [saveToSupabase]);

  const resetData = useCallback(() => {
    setData({});
    setLastSaved(null);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  return (
    <OnboardingContext.Provider value={{ 
      data, 
      updateData, 
      resetData,
      isLoading,
      isSaving,
      lastSaved
    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
}