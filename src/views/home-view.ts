import { define, html, router } from 'hybrids'
import { sharedStyles } from '../styles'

interface HomeView extends HTMLElement {
  count: number
}

function increaseCount(host: HomeView) {
  host.count += 1
}

const HomeView = define<HomeView>({
  [router.connect]: {
    url: '/',
  },
  tag: 'home-view',
  count: 0,
  render: ({ count }) =>
    html`
      <div class="home">
        <h1 class="home-title" data-testid="welcome-title">Welcome to TWD</h1>
        <p class="lead">
          Test While Developing, in-browser testing for Vite apps, running inside a Hybrids app.
        </p>
        <p>
          Get started by reading the
          <a href="https://twd.dev/" target="_blank" rel="noopener noreferrer">documentation</a>.
        </p>
        <button class="button" onclick="${increaseCount}" data-testid="counter-button">
          Count is ${count}
        </button>
      </div>
    `.css`${sharedStyles}`,
})

export default HomeView
