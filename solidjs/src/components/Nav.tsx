import { createSignal, onCleanup, onMount } from 'solid-js'
import { A } from '@solidjs/router'
import { SITE_NAME } from '@/site'
import './Nav.css'

/** Sticky header. Gains a border and blur once the page scrolls. */
export default function Nav() {
  const [scrolled, setScrolled] = createSignal(false)

  onMount(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    onCleanup(() => window.removeEventListener('scroll', onScroll))
  })

  return (
    <header class="nav" classList={{ 'nav--scrolled': scrolled() }}>
      <div class="container nav__inner">
        <A href="/" class="nav__brand">
          {SITE_NAME}
        </A>
        <nav class="nav__links" aria-label="Main">
          <a href="/#features">Features</a>
          <a href="/#get-started" class="btn btn--primary btn--sm">
            Get started
          </a>
        </nav>
      </div>
    </header>
  )
}
