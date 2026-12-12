import { CONTACT_EMAIL } from '@/site'

// Placeholder. Replace with a policy that matches how you handle data, and reviewed by someone
// qualified to do so.
export default function Privacy() {
  return (
    <main class="container page prose">
      <h1 class="title">Privacy policy</h1>
      <p>
        This site uses PostHog for analytics, and only after you accept the cookie banner. Declining
        keeps analytics off. Your choice is stored in your browser.
      </p>
      <p>
        Questions: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </main>
  )
}
