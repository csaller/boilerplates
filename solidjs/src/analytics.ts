import posthog from 'posthog-js'

const CONSENT_KEY = 'analytics_consent'

type Consent = 'accepted' | 'declined'

function readConsent(): Consent | null {
  const value = localStorage.getItem(CONSENT_KEY)
  return value === 'accepted' || value === 'declined' ? value : null
}

/** True once the visitor has answered the cookie banner, either way. */
export function consentDecided(): boolean {
  return readConsent() !== null
}

function hasConsent(): boolean {
  return readConsent() === 'accepted'
}

/**
 * Starts PostHog, but only after the visitor accepted. Does nothing without
 * `VITE_POSTHOG_KEY`, so analytics stay off until you configure them.
 */
export function initAnalytics(): void {
  const key = import.meta.env.VITE_POSTHOG_KEY
  if (!key || !hasConsent() || posthog.__loaded) return

  posthog.init(key, {
    api_host: import.meta.env.VITE_POSTHOG_HOST ?? 'https://us.i.posthog.com',
    // Page views are sent by hand on route changes (see Layout).
    capture_pageview: false,
    autocapture: false,
    disable_session_recording: true,
    persistence: 'localStorage'
  })
}

export function acceptCookies(): void {
  localStorage.setItem(CONSENT_KEY, 'accepted')
  initAnalytics()
  if (posthog.__loaded) posthog.opt_in_capturing()
}

export function declineCookies(): void {
  localStorage.setItem(CONSENT_KEY, 'declined')
  if (posthog.__loaded) {
    posthog.opt_out_capturing()
    posthog.reset()
  }
}

/** Sends an event. Silent unless the visitor accepted and PostHog is running. */
export function captureEvent(name: string, properties?: Record<string, unknown>): void {
  if (!hasConsent() || !posthog.__loaded) return
  posthog.capture(name, properties)
}
