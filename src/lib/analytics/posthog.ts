/**
 * PostHog Analytics SDK Integration
 * 
 * This module provides a type-safe wrapper around PostHog analytics.
 * It handles initialization, event tracking, user identification, and feature flags.
 * 
 * STUB IMPLEMENTATION: Replace with actual PostHog SDK when ready
 */

import { AnalyticsEventName, AnalyticsProperties } from './events';

// ============================================================================
// Configuration
// ============================================================================

interface PostHogConfig {
  apiKey: string;
  apiHost?: string;
  autocapture?: boolean;
  capturePageview?: boolean;
  capturePageleave?: boolean;
  enableSessionRecording?: boolean;
  debug?: boolean;
}

const DEFAULT_CONFIG: Partial<PostHogConfig> = {
  apiHost: 'https://app.posthog.com',
  autocapture: true,
  capturePageview: true,
  capturePageleave: true,
  enableSessionRecording: false,
  debug: process.env.NODE_ENV === 'development',
};

// ============================================================================
// PostHog Client Stub
// ============================================================================

class PostHogClient {
  private initialized = false;
  private config: PostHogConfig | null = null;
  private userId: string | null = null;
  private userProperties: Record<string, any> = {};
  private eventQueue: Array<{ event: string; properties?: any; timestamp: Date }> = [];

  /**
   * Initialize PostHog SDK
   */
  init(apiKey: string, options?: Partial<PostHogConfig>): void {
    if (this.initialized) {
      console.warn('[PostHog] Already initialized');
      return;
    }

    this.config = {
      apiKey,
      ...DEFAULT_CONFIG,
      ...options,
    };

    // TODO: Replace with actual PostHog initialization
    // import('posthog-js').then((posthog) => {
    //   posthog.init(apiKey, {
    //     api_host: this.config.apiHost,
    //     autocapture: this.config.autocapture,
    //     capture_pageview: this.config.capturePageview,
    //     capture_pageleave: this.config.capturePageleave,
    //     enable_recording_console_log: this.config.debug,
    //   });
    // });

    this.initialized = true;

    if (this.config.debug) {
      console.log('[PostHog] Initialized (STUB MODE)', {
        apiKey: this.maskApiKey(apiKey),
        options,
      });
    }

    // Log first event to confirm initialization
    this.track('analytics_sdk_initialized', {
      sdk_version: '1.0.0-stub',
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Track an analytics event
   */
  track(event: AnalyticsEventName | string, properties?: AnalyticsProperties): void {
    if (!this.initialized) {
      console.warn('[PostHog] Not initialized. Call init() first.');
      return;
    }

    const eventData = {
      event,
      properties: {
        ...properties,
        user_id: this.userId,
        timestamp: new Date().toISOString(),
        page_path: typeof window !== 'undefined' ? window.location.pathname : undefined,
        page_url: typeof window !== 'undefined' ? window.location.href : undefined,
      },
      timestamp: new Date(),
    };

    this.eventQueue.push(eventData);

    // TODO: Replace with actual PostHog event tracking
    // posthog.capture(event, eventData.properties);

    if (this.config?.debug) {
      console.log('[PostHog] Event tracked:', eventData);
    }
  }

  /**
   * Identify a user
   */
  identify(userId: string, properties?: Record<string, any>): void {
    if (!this.initialized) {
      console.warn('[PostHog] Not initialized. Call init() first.');
      return;
    }

    this.userId = userId;
    this.userProperties = { ...this.userProperties, ...properties };

    // TODO: Replace with actual PostHog identification
    // posthog.identify(userId, properties);

    if (this.config?.debug) {
      console.log('[PostHog] User identified:', {
        userId: this.maskUserId(userId),
        properties,
      });
    }

    this.track('user_identified', {
      user_id: userId,
      properties,
    });
  }

  /**
   * Set user properties
   */
  setUserProperties(properties: Record<string, any>): void {
    if (!this.initialized) {
      console.warn('[PostHog] Not initialized. Call init() first.');
      return;
    }

    this.userProperties = { ...this.userProperties, ...properties };

    // TODO: Replace with actual PostHog people properties
    // posthog.people.set(properties);

    if (this.config?.debug) {
      console.log('[PostHog] User properties set:', properties);
    }
  }

  /**
   * Reset user identity (for logout)
   */
  reset(): void {
    if (!this.initialized) {
      return;
    }

    this.userId = null;
    this.userProperties = {};

    // TODO: Replace with actual PostHog reset
    // posthog.reset();

    if (this.config?.debug) {
      console.log('[PostHog] User identity reset');
    }
  }

  /**
   * Get feature flag value
   */
  getFeatureFlag(flagKey: string): boolean | string | undefined {
    if (!this.initialized) {
      console.warn('[PostHog] Not initialized. Call init() first.');
      return undefined;
    }

    // TODO: Replace with actual PostHog feature flag check
    // return posthog.getFeatureFlag(flagKey);

    if (this.config?.debug) {
      console.log('[PostHog] Feature flag checked:', flagKey, '(returning undefined in stub mode)');
    }

    return undefined;
  }

  /**
   * Check if feature flag is enabled
   */
  isFeatureEnabled(flagKey: string): boolean {
    const value = this.getFeatureFlag(flagKey);
    return value === true || value === 'true';
  }

  /**
   * Get all active feature flags
   */
  getFeatureFlags(): Record<string, boolean | string> {
    if (!this.initialized) {
      console.warn('[PostHog] Not initialized. Call init() first.');
      return {};
    }

    // TODO: Replace with actual PostHog feature flags retrieval
    // return posthog.getFeatureFlags();

    return {};
  }

  /**
   * Utility: Mask API key for logging
   */
  private maskApiKey(apiKey: string): string {
    if (apiKey.length <= 8) return '****';
    return `${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}`;
  }

  /**
   * Utility: Mask user ID for logging
   */
  private maskUserId(userId: string): string {
    if (userId.length <= 8) return '****';
    return `${userId.substring(0, 4)}...${userId.substring(userId.length - 4)}`;
  }

  /**
   * Get event queue (for debugging)
   */
  getEventQueue(): Array<{ event: string; properties?: any; timestamp: Date }> {
    return [...this.eventQueue];
  }

  /**
   * Get initialization status
   */
  isInitialized(): boolean {
    return this.initialized;
  }
}

// ============================================================================
// Singleton Instance
// ============================================================================

export const posthog = new PostHogClient();

// ============================================================================
// Convenience Functions
// ============================================================================

/**
 * Initialize analytics SDK
 */
export function initAnalytics(apiKey?: string, options?: Partial<PostHogConfig>): void {
  // Get API key from environment if not provided
  const key = apiKey || process.env.NEXT_PUBLIC_POSTHOG_API_KEY || 'stub-api-key-for-testing';
  
  posthog.init(key, options);
}

/**
 * Track an event
 */
export function trackEvent(event: AnalyticsEventName | string, properties?: AnalyticsProperties): void {
  posthog.track(event, properties);
}

/**
 * Identify a user
 */
export function identifyUser(userId: string, properties?: Record<string, any>): void {
  posthog.identify(userId, properties);
}

/**
 * Update user properties
 */
export function updateUserProperties(properties: Record<string, any>): void {
  posthog.setUserProperties(properties);
}

/**
 * Reset analytics on logout
 */
export function resetAnalytics(): void {
  posthog.reset();
}

/**
 * Check if feature is enabled
 */
export function isFeatureEnabled(flagKey: string): boolean {
  return posthog.isFeatureEnabled(flagKey);
}

/**
 * Get feature flag value
 */
export function getFeatureFlag(flagKey: string): boolean | string | undefined {
  return posthog.getFeatureFlag(flagKey);
}

// ============================================================================
// Default Export
// ============================================================================

export default posthog;
