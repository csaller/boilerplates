import { beforeEach, describe, expect, it, vi } from 'vitest'

const posthog = vi.hoisted(() => ({
  __loaded: false,
  init: vi.fn(() => {
    posthog.__loaded = true
  }),
  capture: vi.fn(),
  opt_in_capturing: vi.fn(),
  opt_out_capturing: vi.fn(),
  reset: vi.fn()
}))
vi.mock('posthog-js', () => ({ default: posthog }))

import { acceptCookies, captureEvent, consentDecided, declineCookies } from '@/analytics'

beforeEach(() => {
  localStorage.clear()
  posthog.__loaded = false
  vi.clearAllMocks()
  vi.stubEnv('VITE_POSTHOG_KEY', 'phc_test')
})

describe('analytics consent', () => {
  it('starts undecided and sends nothing', () => {
    expect(consentDecided()).toBe(false)
    captureEvent('clicked')
    expect(posthog.init).not.toHaveBeenCalled()
    expect(posthog.capture).not.toHaveBeenCalled()
  })

  it('initializes PostHog only after the visitor accepts', () => {
    acceptCookies()
    expect(consentDecided()).toBe(true)
    expect(posthog.init).toHaveBeenCalledOnce()

    captureEvent('clicked', { id: 1 })
    expect(posthog.capture).toHaveBeenCalledWith('clicked', { id: 1 })
  })

  it('stays off without a PostHog key even after accepting', () => {
    vi.stubEnv('VITE_POSTHOG_KEY', '')
    acceptCookies()
    expect(posthog.init).not.toHaveBeenCalled()
    captureEvent('clicked')
    expect(posthog.capture).not.toHaveBeenCalled()
  })

  it('stops capturing once the visitor declines', () => {
    acceptCookies()
    declineCookies()
    expect(posthog.opt_out_capturing).toHaveBeenCalled()

    captureEvent('clicked')
    expect(posthog.capture).not.toHaveBeenCalled()
  })

  it('remembers a decline without ever starting PostHog', () => {
    declineCookies()
    expect(consentDecided()).toBe(true)
    expect(posthog.init).not.toHaveBeenCalled()
  })
})
