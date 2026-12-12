import { createEffect, on, type ParentComponent } from 'solid-js'
import { useLocation } from '@solidjs/router'
import { captureEvent } from '@/analytics'
import CookieBanner from '@/components/CookieBanner'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import './Layout.css'

/** Router root: page chrome plus one `$pageview` per route change. */
const Layout: ParentComponent = props => {
  const location = useLocation()

  createEffect(
    on(
      () => location.pathname,
      path => captureEvent('$pageview', { path })
    )
  )

  return (
    <>
      <Nav />
      <div class="layout-content">{props.children}</div>
      <Footer />
      <CookieBanner />
    </>
  )
}

export default Layout
