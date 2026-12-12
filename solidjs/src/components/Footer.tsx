import { A } from '@solidjs/router'
import { CONTACT_EMAIL, SITE_NAME } from '@/site'
import './Footer.css'

export default function Footer() {
  return (
    <footer class="footer">
      <div class="container footer__inner">
        <p class="footer__brand">{SITE_NAME}</p>
        <nav class="footer__nav" aria-label="Footer">
          <A href="/privacy">Privacy policy</A>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>
        <p>
          &copy; {new Date().getFullYear()} {SITE_NAME}
        </p>
      </div>
    </footer>
  )
}
