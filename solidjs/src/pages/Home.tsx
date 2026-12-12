import { For } from 'solid-js'
import { SITE_NAME } from '@/site'
import './Home.css'

const FEATURES = [
  { title: 'Fast by default', body: 'Vite, SolidJS and static assets served from the edge.' },
  { title: 'Typed end to end', body: 'Strict TypeScript, type-aware lint and tests.' },
  { title: 'Privacy first', body: 'Analytics stay off until a visitor accepts the cookie banner.' }
]

export default function Home() {
  return (
    <main>
      <section class="hero">
        <div class="container hero__inner">
          <h1 class="title">{SITE_NAME}</h1>
          <p class="lede">Replace this with one sentence about what you offer.</p>
          <a href="#get-started" class="btn btn--primary">
            Get started
          </a>
        </div>
      </section>

      <section class="section" id="features">
        <div class="container">
          <h2 class="title title--sm">Features</h2>
          <ul class="features">
            <For each={FEATURES}>
              {feature => (
                <li class="feature">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              )}
            </For>
          </ul>
        </div>
      </section>

      <section class="section section--sunken" id="get-started">
        <div class="container">
          <h2 class="title title--sm">Get started</h2>
          <p class="lede">Put your call to action, signup form or contact details here.</p>
        </div>
      </section>
    </main>
  )
}
