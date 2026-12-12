import { createSignal, Show } from 'solid-js'
import { A } from '@solidjs/router'
import { acceptCookies, consentDecided, declineCookies } from '@/analytics'
import './CookieBanner.css'

/** Asks once. The answer is stored in localStorage and gates all analytics. */
export default function CookieBanner() {
  const [visible, setVisible] = createSignal(!consentDecided())

  const answer = (accept: boolean) => {
    if (accept) acceptCookies()
    else declineCookies()
    setVisible(false)
  }

  return (
    <Show when={visible()}>
      <div class="cookie-banner" role="region" aria-label="Cookie notice">
        <p class="cookie-banner__text">
          We use cookies to understand how the site is used.{' '}
          <A href="/privacy" class="cookie-banner__link">
            Learn more
          </A>
          .
        </p>
        <div class="cookie-banner__actions">
          <button class="cookie-banner__decline" onClick={() => answer(false)}>
            Decline
          </button>
          <button class="cookie-banner__accept" onClick={() => answer(true)}>
            Accept
          </button>
        </div>
      </div>
    </Show>
  )
}
