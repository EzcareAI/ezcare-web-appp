/**
 * Analytics Provider Component
 * 
 * Initializes the analytics SDK when the app loads.
 * Wrap your app with this provider to enable analytics tracking.
 */

'use client';

import { useEffect, ReactNode } from 'react';
import { initAnalytics, trackEvent, AuthEvents } from '@/lib/analytics';

interface AnalyticsProviderProps {
  children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  useEffect(() => {
    // Initialize analytics SDK on mount
    initAnalytics();
    
    // Track app opened event
    trackEvent('app_opened', {
      platform: 'web',
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
      timestamp: new Date().toISOString(),
    });

    // Optional: Track page views on route changes
    if (typeof window !== 'undefined') {
      const handleRouteChange = () => {
        trackEvent('page_viewed', {
          path: window.location.pathname,
          url: window.location.href,
          referrer: document.referrer,
        });
      };

      // Track initial page view
      handleRouteChange();

      // Listen for route changes (Next.js App Router)
      window.addEventListener('popstate', handleRouteChange);

      return () => {
        window.removeEventListener('popstate', handleRouteChange);
      };
    }
  }, []);

  return <>{children}</>;
}
