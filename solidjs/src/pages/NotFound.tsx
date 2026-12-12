import { A } from '@solidjs/router'

export default function NotFound() {
  return (
    <main class="container page">
      <h1 class="title">Page not found</h1>
      <p class="lede">That address does not exist.</p>
      <A href="/" class="btn btn--primary">
        Back to home
      </A>
    </main>
  )
}
