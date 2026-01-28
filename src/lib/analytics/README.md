# Analytics Module

A type-safe analytics instrumentation system for the EZCare Web application, featuring PostHog SDK integration (currently in stub mode for testing).

## 📋 Overview

This module provides:
- **Comprehensive event tracking** with predefined event types
- **User identification and properties** management
- **Feature flags** support (when PostHog is fully integrated)
- **Type-safe API** with TypeScript
- **Stub mode** for testing without external dependencies

## 🚀 Quick Start

### 1. Installation

The analytics module is already integrated into the app. To enable full PostHog functionality:

```bash
npm install posthog-js
```

### 2. Configuration

Add your PostHog API key to `.env.local`:

```env
NEXT_PUBLIC_POSTHOG_API_KEY=your_api_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

### 3. Basic Usage

The SDK is automatically initialized when the app loads via the `AnalyticsProvider` in the root layout.

```tsx
import { trackEvent, MealLogEvents } from '@/lib/analytics';

// Track a simple event
trackEvent('button_clicked');

// Track an event with properties
trackEvent(MealLogEvents.MEAL_LOG_COMPLETED, {
  meal_type: 'breakfast',
  has_photo: true,
  score: 9,
});
```

## 📊 Available Events

### Authentication Events
```tsx
import { AuthEvents, trackEvent } from '@/lib/analytics';

trackEvent(AuthEvents.SIGN_UP_STARTED);
trackEvent(AuthEvents.SIGN_IN_COMPLETED);
trackEvent(AuthEvents.SIGN_OUT);
```

### Onboarding Events
```tsx
import { OnboardingEvents, trackEvent } from '@/lib/analytics';

trackEvent(OnboardingEvents.ONBOARDING_STARTED);
trackEvent(OnboardingEvents.ONBOARDING_STEP_VIEWED, {
  step_name: 'Welcome',
  step_number: 1,
  total_steps: 10,
  time_spent_seconds: 45,
});
trackEvent(OnboardingEvents.ONBOARDING_COMPLETED);
```

### Check-in Events
```tsx
import { CheckInEvents, trackEvent } from '@/lib/analytics';

trackEvent(CheckInEvents.MORNING_CHECKIN_COMPLETED, {
  type: 'morning',
  mood: 8,
  energy_level: 7,
  completion_time_seconds: 120,
});
```

### Meal Logging Events
```tsx
import { MealLogEvents, trackEvent } from '@/lib/analytics';

trackEvent(MealLogEvents.MEAL_LOG_COMPLETED, {
  meal_type: 'lunch',
  has_photo: true,
  has_notes: true,
  score: 8,
});

trackEvent(MealLogEvents.MEAL_PHOTO_UPLOADED, {
  photo_size_kb: 1024,
});
```

### Subscription Events
```tsx
import { SubscriptionEvents, trackEvent } from '@/lib/analytics';

trackEvent(SubscriptionEvents.PAYWALL_VIEWED);
trackEvent(SubscriptionEvents.SUBSCRIPTION_COMPLETED, {
  plan_name: 'Premium',
  price: 9.99,
  currency: 'USD',
  billing_period: 'monthly',
});
```

### Error Tracking
```tsx
import { ErrorEvents, trackEvent } from '@/lib/analytics';

trackEvent(ErrorEvents.API_ERROR, {
  error_message: 'Failed to fetch user data',
  error_code: '500',
  component: 'UserProfile',
  user_action: 'load_profile',
});
```

## 👤 User Identification

### Identify a User (on sign-in)
```tsx
import { identifyUser } from '@/lib/analytics';

identifyUser(userId, {
  email: user.email,
  name: user.name,
  plan: 'premium',
  signup_date: user.createdAt,
});
```

### Update User Properties
```tsx
import { updateUserProperties } from '@/lib/analytics';

updateUserProperties({
  subscription_status: 'active',
  last_check_in: new Date().toISOString(),
  total_meals_logged: 156,
});
```

### Reset on Logout
```tsx
import { resetAnalytics } from '@/lib/analytics';

// Call when user logs out
resetAnalytics();
```

## 🎯 Feature Flags

```tsx
import { isFeatureEnabled, getFeatureFlag } from '@/lib/analytics';

// Check if a feature is enabled
if (isFeatureEnabled('new_meal_scanner')) {
  // Show new feature
}

// Get feature flag value
const variant = getFeatureFlag('homepage_variant');
```

## 🧪 Testing

Navigate to `/test-analytics` in your development environment to access the interactive test page. This page allows you to:

- ✅ Verify SDK initialization
- ✅ Test user identification
- ✅ Track sample events
- ✅ View event queue in real-time
- ✅ Test custom events

## 📝 Event Naming Convention

Events follow the pattern: `category_action_target`

Examples:
- `auth_signup_completed`
- `meal_log_started`
- `subscription_checkout_completed`
- `progress_chart_interacted`

## 🔧 Advanced Usage

### Manual Initialization (if needed)
```tsx
import { initAnalytics } from '@/lib/analytics';

initAnalytics('your-api-key', {
  apiHost: 'https://app.posthog.com',
  autocapture: true,
  capturePageview: true,
  enableSessionRecording: false,
  debug: process.env.NODE_ENV === 'development',
});
```

### Direct PostHog Access
```tsx
import { posthog } from '@/lib/analytics';

// Check if initialized
if (posthog.isInitialized()) {
  // Do something
}

// Get event queue (for debugging)
const events = posthog.getEventQueue();
console.log('Tracked events:', events);
```

## 🚦 Switching to Production Mode

Currently running in **stub mode**. To enable full PostHog functionality:

1. Install PostHog SDK:
   ```bash
   npm install posthog-js
   ```

2. Update `src/lib/analytics/posthog.ts`:
   - Uncomment the actual PostHog SDK imports and initialization code
   - Comment out the stub implementations

3. Add your API key to `.env.local`

4. Deploy and verify events appear in your PostHog dashboard

## 📚 Event Reference

Full event list available in [`src/lib/analytics/events.ts`](./events.ts):

- **Auth**: Sign up, sign in, sign out
- **Onboarding**: Steps, completion, skipping
- **Check-ins**: Morning/evening check-ins
- **Meal Logs**: Logging, photos, details
- **Progress**: Chart views, insights
- **Subscriptions**: Paywall, purchases, cancellations
- **Chat**: Messages, AI responses
- **Settings**: Profile updates, preferences
- **Errors**: API errors, network issues
- **Performance**: Page load times, API latency

## 🎨 Design Principles

- **Type-safe**: Full TypeScript support with predefined event types
- **Centralized**: All events defined in one place
- **Testable**: Stub mode allows testing without external dependencies
- **Flexible**: Easy to add custom events while maintaining structure
- **Privacy-focused**: User data handling follows best practices

## 📞 Support

For questions or issues with analytics:
1. Check the test page at `/test-analytics`
2. Review event definitions in `src/lib/analytics/events.ts`
3. Consult PostHog documentation at https://posthog.com/docs
