import { render } from 'solid-js/web'
import { Route, Router } from '@solidjs/router'
import { initAnalytics } from '@/analytics'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import Privacy from '@/pages/Privacy'
import '@/styles/global.css'

initAnalytics()

// Add pages here. `Layout` wraps every route with the nav, footer and cookie banner.
render(
  () => (
    <Router root={Layout}>
      <Route path="/" component={Home} />
      <Route path="/privacy" component={Privacy} />
      <Route path="*" component={NotFound} />
    </Router>
  ),
  document.getElementById('root')!
)
