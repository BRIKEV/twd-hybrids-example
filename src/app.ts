import { define, html, router } from 'hybrids'
import HomeView from './views/home-view'
import AboutView from './views/about-view'
import TodosView from './views/todos-view'

interface TwdApp extends HTMLElement {
  stack: HTMLElement[]
}

const TwdApp = define<TwdApp>({
  tag: 'twd-app',
  stack: router([HomeView, AboutView, TodosView], { url: '/' }),
  render: ({ stack }) => html`
    <div class="page">
      <header class="header">
        <div class="header-inner">
          <div class="brand">TWD Hybrids Example</div>
          <nav class="nav">
            <a href="${router.url(HomeView)}">Home</a>
            <a href="${router.url(AboutView)}">About</a>
            <a href="${router.url(TodosView)}">Todos</a>
          </nav>
        </div>
      </header>

      <main class="main">${stack}</main>
    </div>
  `.css`
    :host {
      display: block;
      min-height: 100vh;
      background: #f5f6fa;
      color: #1f2330;
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
      line-height: 1.5;
    }

    * {
      box-sizing: border-box;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    .header {
      border-bottom: 1px solid #e3e6ee;
      background: #ffffff;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .header-inner {
      max-width: 72rem;
      margin: 0 auto;
      padding: 1rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 1.5rem;
      align-items: center;
      justify-content: space-between;
    }

    .brand {
      font-size: 1.25rem;
      font-weight: 700;
      color: #3b5bdb;
    }

    .nav {
      display: flex;
      gap: 1.5rem;
      font-weight: 600;
    }

    .nav a {
      padding: 0.25rem 0;
      border-bottom: 2px solid transparent;
    }

    .nav a:hover {
      color: #3b5bdb;
      border-color: #3b5bdb;
    }

    .main {
      max-width: 72rem;
      margin: 0 auto;
      padding: 2.5rem 1rem;
    }
  `,
})

export default TwdApp
