/**
 * Analytics Test Page
 * 
 * This page demonstrates the analytics SDK functionality.
 * Navigate to /test-analytics to see it in action.
 */

'use client';

import { useState } from 'react';
import {
  trackEvent,
  identifyUser,
  updateUserProperties,
  resetAnalytics,
  isFeatureEnabled,
  posthog,
  AuthEvents,
  OnboardingEvents,
  CheckInEvents,
  MealLogEvents,
} from '@/lib/analytics';

export default function TestAnalyticsPage() {
  const [userId, setUserId] = useState('');
  const [eventName, setEventName] = useState('');
  const [eventQueue, setEventQueue] = useState<any[]>([]);

  const handleTrackEvent = (event: string, properties?: any) => {
    trackEvent(event, properties);
    refreshQueue();
  };

  const handleIdentifyUser = () => {
    if (!userId) return;
    identifyUser(userId, {
      email: `${userId}@example.com`,
      name: `Test User ${userId}`,
      signup_date: new Date().toISOString(),
    });
    refreshQueue();
  };

  const handleUpdateProperties = () => {
    updateUserProperties({
      last_activity: new Date().toISOString(),
      test_property: 'updated_value',
    });
    refreshQueue();
  };

  const handleReset = () => {
    resetAnalytics();
    setUserId('');
    refreshQueue();
  };

  const refreshQueue = () => {
    setEventQueue(posthog.getEventQueue());
  };

  const checkInitialization = () => {
    const isInit = posthog.isInitialized();
    alert(`SDK Initialized: ${isInit}`);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#B2EBF2] via-[#80DEEA] to-[#4DD0E1] p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h1 className="text-3xl font-bold text-[#263238]">
            📊 Analytics SDK Test
          </h1>
          <p className="mt-2 text-[#546E7A]">
            Test the PostHog analytics implementation (stub mode)
          </p>
          <div className="mt-4 flex gap-4">
            <button
              onClick={checkInitialization}
              className="rounded-lg bg-[#00BCD4] px-4 py-2 font-medium text-white transition-colors hover:bg-[#00ACC1]"
            >
              Check Initialization
            </button>
            <button
              onClick={refreshQueue}
              className="rounded-lg bg-[#78909C] px-4 py-2 font-medium text-white transition-colors hover:bg-[#546E7A]"
            >
              Refresh Queue
            </button>
          </div>
        </div>

        {/* User Identification */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-xl font-bold text-[#263238]">
            👤 User Identification
          </h2>
          <div className="mt-4 flex gap-4">
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter user ID"
              className="flex-1 rounded-lg border border-[#B2EBF2] px-4 py-2 focus:border-[#00BCD4] focus:outline-none"
            />
            <button
              onClick={handleIdentifyUser}
              disabled={!userId}
              className="rounded-lg bg-[#00BCD4] px-6 py-2 font-medium text-white transition-colors hover:bg-[#00ACC1] disabled:bg-[#B2EBF2]"
            >
              Identify User
            </button>
          </div>
          <div className="mt-4 flex gap-4">
            <button
              onClick={handleUpdateProperties}
              className="rounded-lg border-2 border-[#00BCD4] px-6 py-2 font-medium text-[#00BCD4] transition-colors hover:bg-[#E0F7FA]"
            >
              Update Properties
            </button>
            <button
              onClick={handleReset}
              className="rounded-lg bg-red-500 px-6 py-2 font-medium text-white transition-colors hover:bg-red-600"
            >
              Reset Identity
            </button>
          </div>
        </div>

        {/* Predefined Events */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-xl font-bold text-[#263238]">
            🎯 Track Events
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {/* Auth Events */}
            <div>
              <h3 className="mb-2 font-semibold text-[#37474F]">Auth Events</h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleTrackEvent(AuthEvents.SIGN_UP_STARTED)}
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Sign Up Started
                </button>
                <button
                  onClick={() => handleTrackEvent(AuthEvents.SIGN_IN_COMPLETED)}
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Sign In Completed
                </button>
              </div>
            </div>

            {/* Onboarding Events */}
            <div>
              <h3 className="mb-2 font-semibold text-[#37474F]">Onboarding</h3>
              <div className="space-y-2">
                <button
                  onClick={() =>
                    handleTrackEvent(OnboardingEvents.ONBOARDING_STARTED)
                  }
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Onboarding Started
                </button>
                <button
                  onClick={() =>
                    handleTrackEvent(OnboardingEvents.ONBOARDING_STEP_VIEWED, {
                      step_name: 'Welcome',
                      step_number: 1,
                      total_steps: 10,
                    })
                  }
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Step Viewed (with props)
                </button>
              </div>
            </div>

            {/* Check-in Events */}
            <div>
              <h3 className="mb-2 font-semibold text-[#37474F]">Check-ins</h3>
              <div className="space-y-2">
                <button
                  onClick={() =>
                    handleTrackEvent(CheckInEvents.MORNING_CHECKIN_COMPLETED, {
                      type: 'morning',
                      mood: 8,
                      energy_level: 7,
                    })
                  }
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Morning Check-in
                </button>
                <button
                  onClick={() =>
                    handleTrackEvent(CheckInEvents.EVENING_CHECKIN_COMPLETED, {
                      type: 'evening',
                      stress_level: 4,
                      sleep_quality: 8,
                    })
                  }
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Evening Check-in
                </button>
              </div>
            </div>

            {/* Meal Log Events */}
            <div>
              <h3 className="mb-2 font-semibold text-[#37474F]">Meal Logs</h3>
              <div className="space-y-2">
                <button
                  onClick={() =>
                    handleTrackEvent(MealLogEvents.MEAL_LOG_COMPLETED, {
                      meal_type: 'breakfast',
                      has_photo: true,
                      score: 9,
                    })
                  }
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Meal Logged
                </button>
                <button
                  onClick={() =>
                    handleTrackEvent(MealLogEvents.MEAL_PHOTO_UPLOADED, {
                      photo_size_kb: 1024,
                    })
                  }
                  className="w-full rounded-lg bg-[#E0F7FA] px-4 py-2 text-left text-sm transition-colors hover:bg-[#B2EBF2]"
                >
                  Photo Uploaded
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Event */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-xl font-bold text-[#263238]">
            ✏️ Custom Event
          </h2>
          <div className="mt-4 flex gap-4">
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="Enter custom event name"
              className="flex-1 rounded-lg border border-[#B2EBF2] px-4 py-2 focus:border-[#00BCD4] focus:outline-none"
            />
            <button
              onClick={() => {
                if (eventName) {
                  handleTrackEvent(eventName, { custom: true });
                  setEventName('');
                }
              }}
              disabled={!eventName}
              className="rounded-lg bg-[#00BCD4] px-6 py-2 font-medium text-white transition-colors hover:bg-[#00ACC1] disabled:bg-[#B2EBF2]"
            >
              Track Custom
            </button>
          </div>
        </div>

        {/* Event Queue Display */}
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-xl font-bold text-[#263238]">
            📋 Event Queue ({eventQueue.length} events)
          </h2>
          <div className="mt-4 max-h-96 space-y-2 overflow-y-auto">
            {eventQueue.length === 0 ? (
              <p className="text-[#78909C]">
                No events tracked yet. Try clicking some buttons above!
              </p>
            ) : (
              eventQueue.map((event, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-[#E0F7FA] bg-[#E0F7FA]/30 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-[#263238]">
                        {event.event}
                      </p>
                      <p className="mt-1 text-xs text-[#78909C]">
                        {event.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                  {event.properties && (
                    <pre className="mt-2 overflow-x-auto rounded bg-[#263238] p-2 text-xs text-[#B2EBF2]">
                      {JSON.stringify(event.properties, null, 2)}
                    </pre>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
