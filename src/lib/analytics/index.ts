/**
 * Analytics Module
 * 
 * Central export point for all analytics functionality.
 * Provides a clean API for tracking events throughout the application.
 */

// Core functionality
export {
  posthog,
  initAnalytics,
  trackEvent,
  identifyUser,
  updateUserProperties,
  resetAnalytics,
  isFeatureEnabled,
  getFeatureFlag,
} from './posthog';

// Event definitions
export {
  AuthEvents,
  OnboardingEvents,
  CheckInEvents,
  MealLogEvents,
  ProgressEvents,
  SubscriptionEvents,
  ChatEvents,
  SettingsEvents,
  ErrorEvents,
  PerformanceEvents,
} from './events';

// Types
export type {
  AnalyticsEventName,
  AnalyticsProperties,
  OnboardingStepProperties,
  CheckInProperties,
  MealLogProperties,
  SubscriptionProperties,
  ErrorProperties,
  PerformanceProperties,
} from './events';
