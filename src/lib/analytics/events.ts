/**
 * Analytics Event Definitions
 * 
 * This file contains all trackable events in the EZCare application.
 * Each event follows a consistent naming pattern: category_action_target
 */

// ============================================================================
// Authentication & Onboarding Events
// ============================================================================

export const AuthEvents = {
  SIGN_UP_STARTED: 'auth_signup_started',
  SIGN_UP_COMPLETED: 'auth_signup_completed',
  SIGN_UP_FAILED: 'auth_signup_failed',
  SIGN_IN_STARTED: 'auth_signin_started',
  SIGN_IN_COMPLETED: 'auth_signin_completed',
  SIGN_IN_FAILED: 'auth_signin_failed',
  SIGN_OUT: 'auth_signout_completed',
} as const;

export const OnboardingEvents = {
  ONBOARDING_STARTED: 'onboarding_started',
  ONBOARDING_STEP_VIEWED: 'onboarding_step_viewed',
  ONBOARDING_STEP_COMPLETED: 'onboarding_step_completed',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  ONBOARDING_SKIPPED: 'onboarding_skipped',
} as const;

// ============================================================================
// User Engagement Events
// ============================================================================

export const CheckInEvents = {
  MORNING_CHECKIN_STARTED: 'checkin_morning_started',
  MORNING_CHECKIN_COMPLETED: 'checkin_morning_completed',
  EVENING_CHECKIN_STARTED: 'checkin_evening_started',
  EVENING_CHECKIN_COMPLETED: 'checkin_evening_completed',
  CHECKIN_SKIPPED: 'checkin_skipped',
} as const;

export const MealLogEvents = {
  MEAL_LOG_STARTED: 'meal_log_started',
  MEAL_LOG_COMPLETED: 'meal_log_completed',
  MEAL_PHOTO_UPLOADED: 'meal_photo_uploaded',
  MEAL_PHOTO_FAILED: 'meal_photo_failed',
  MEAL_DETAILS_VIEWED: 'meal_details_viewed',
  MEAL_DELETED: 'meal_deleted',
} as const;

export const ProgressEvents = {
  PROGRESS_PAGE_VIEWED: 'progress_page_viewed',
  PROGRESS_CHART_INTERACTED: 'progress_chart_interacted',
  INSIGHTS_VIEWED: 'progress_insights_viewed',
  METRICS_FILTERED: 'progress_metrics_filtered',
} as const;

// ============================================================================
// Subscription & Monetization Events
// ============================================================================

export const SubscriptionEvents = {
  PAYWALL_VIEWED: 'subscription_paywall_viewed',
  PLAN_SELECTED: 'subscription_plan_selected',
  CHECKOUT_STARTED: 'subscription_checkout_started',
  SUBSCRIPTION_COMPLETED: 'subscription_completed',
  SUBSCRIPTION_FAILED: 'subscription_failed',
  SUBSCRIPTION_CANCELLED: 'subscription_cancelled',
  TRIAL_STARTED: 'subscription_trial_started',
  TRIAL_ENDED: 'subscription_trial_ended',
} as const;

// ============================================================================
// Chat & AI Interaction Events
// ============================================================================

export const ChatEvents = {
  CHAT_OPENED: 'chat_opened',
  MESSAGE_SENT: 'chat_message_sent',
  AI_RESPONSE_RECEIVED: 'chat_ai_response_received',
  CHAT_ERROR: 'chat_error_occurred',
} as const;

// ============================================================================
// Settings & Profile Events
// ============================================================================

export const SettingsEvents = {
  SETTINGS_PAGE_VIEWED: 'settings_page_viewed',
  PROFILE_UPDATED: 'settings_profile_updated',
  NOTIFICATION_SETTINGS_CHANGED: 'settings_notifications_changed',
  THEME_CHANGED: 'settings_theme_changed',
} as const;

// ============================================================================
// App Performance & Errors
// ============================================================================

export const ErrorEvents = {
  API_ERROR: 'error_api_occurred',
  NETWORK_ERROR: 'error_network_occurred',
  IMAGE_UPLOAD_ERROR: 'error_image_upload_occurred',
  UNKNOWN_ERROR: 'error_unknown_occurred',
} as const;

export const PerformanceEvents = {
  PAGE_LOAD_TIME: 'performance_page_load',
  API_RESPONSE_TIME: 'performance_api_response',
} as const;

// ============================================================================
// Type Definitions
// ============================================================================

export type AuthEventName = typeof AuthEvents[keyof typeof AuthEvents];
export type OnboardingEventName = typeof OnboardingEvents[keyof typeof OnboardingEvents];
export type CheckInEventName = typeof CheckInEvents[keyof typeof CheckInEvents];
export type MealLogEventName = typeof MealLogEvents[keyof typeof MealLogEvents];
export type ProgressEventName = typeof ProgressEvents[keyof typeof ProgressEvents];
export type SubscriptionEventName = typeof SubscriptionEvents[keyof typeof SubscriptionEvents];
export type ChatEventName = typeof ChatEvents[keyof typeof ChatEvents];
export type SettingsEventName = typeof SettingsEvents[keyof typeof SettingsEvents];
export type ErrorEventName = typeof ErrorEvents[keyof typeof ErrorEvents];
export type PerformanceEventName = typeof PerformanceEvents[keyof typeof PerformanceEvents];

export type AnalyticsEventName = 
  | AuthEventName
  | OnboardingEventName
  | CheckInEventName
  | MealLogEventName
  | ProgressEventName
  | SubscriptionEventName
  | ChatEventName
  | SettingsEventName
  | ErrorEventName
  | PerformanceEventName;

// ============================================================================
// Event Properties Types
// ============================================================================

export interface OnboardingStepProperties {
  step_name: string;
  step_number: number;
  total_steps: number;
  time_spent_seconds?: number;
}

export interface CheckInProperties {
  type: 'morning' | 'evening';
  completion_time_seconds?: number;
  mood?: number;
  energy_level?: number;
  stress_level?: number;
  sleep_quality?: number;
}

export interface MealLogProperties {
  meal_type?: string;
  has_photo: boolean;
  has_notes: boolean;
  score?: number;
  photo_size_kb?: number;
}

export interface SubscriptionProperties {
  plan_name?: string;
  price?: number;
  currency?: string;
  billing_period?: 'monthly' | 'annual';
  trial_eligible?: boolean;
}

export interface ErrorProperties {
  error_message: string;
  error_code?: string;
  stack_trace?: string;
  component?: string;
  user_action?: string;
}

export interface PerformanceProperties {
  duration_ms: number;
  page_path?: string;
  api_endpoint?: string;
}

export type AnalyticsProperties = 
  | OnboardingStepProperties
  | CheckInProperties
  | MealLogProperties
  | SubscriptionProperties
  | ErrorProperties
  | PerformanceProperties
  | Record<string, any>;
