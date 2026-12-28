import { define, html, router } from 'hybrids'
import HomeView from './views/home-view'
import AboutView from './views/about-view'
import TodosView from './views/todos-view'

interface TwdApp extends HTMLElement {
  stack: HTMLElement[]
}

const link = (view: typeof HomeView | typeof AboutView | typeof TodosView, label: string, current?: string) => html`
  <a href="${router.url(view as any)}" class="${{ active: view.tag === current }}">${label}</a>
`

const TwdApp = define<TwdApp>({
  tag: 'twd-app',
  stack: router([HomeView, AboutView, TodosView], { url: '/' }),
  render: ({ stack }) => {
    const current = stack[0]?.tagName.toLowerCase()
    return html`
      <div class="page">
        <header class="header">
          <div class="header-inner">
            <div class="brand">TWD Hybrids Example</div>
            <nav class="nav">
              ${link(HomeView, 'Home', current)} ${link(AboutView, 'About', current)}
              ${link(TodosView, 'Todos', current)}
            </nav>
          </div>
        </header>

        <main class="main">${stack}</main>
      </div>
    `.css`
      /* Look and feel inspired by https://hybrids.js.org. The custom properties
         are inherited through the Shadow DOM, so every view can use them. */
      :host {
        --blue: #2f72a0;
        --blue-light: #3b8bc0;
        --teal: #62bdd5;
        --pink: #ff8fab;
        --text: #dfe5ee;
        --text-dim: #a3afc2;
        --line: #34435d;
        --surface: #111b27;
        --surface-soft: #1d2433;
        --bg: #242c3d;
        --mono: Inconsolata, Consolas, Menlo, Monaco, monospace;

        display: block;
        min-height: 100vh;
        color: var(--text);
        color-scheme: dark;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 74' fill-opacity='.09'%3E%3Cpath d='M0 13 8 0l46 37L8 74 0 61l30-24z' fill='%232f72a0'/%3E%3Cpath d='M16 13 24 0l48 30v14L24 74l-8-13 38-24z' fill='%2362bdd5'/%3E%3C/svg%3E")
          right -6rem top 8rem / 34rem no-repeat fixed var(--bg);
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
        border-bottom: 1px solid var(--line);
        background: var(--surface-soft);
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
        color: var(--teal);
      }

      /* The double chevron of the Hybrids logo */
      .brand::before {
        content: '';
        display: inline-block;
        width: 1.3em;
        height: 1em;
        margin-right: 0.4em;
        vertical-align: -0.1em;
        background:
          linear-gradient(var(--teal), var(--teal)) 0.35em 0 / 0.95em 100% no-repeat,
          var(--blue);
        clip-path: polygon(0 18%, 18% 0, 100% 50%, 18% 100%, 0 82%, 50% 50%);
      }

      .nav {
        display: flex;
        gap: 1.5rem;
        font-weight: 600;
      }

      .nav a {
        padding: 0.25rem 0;
        border-bottom: 2px solid transparent;
        transition: color 0.2s, border-color 0.2s;
      }

      .nav a:hover,
      .nav a.active {
        color: var(--teal);
      }

      .nav a.active {
        border-color: var(--teal);
      }

      .nav a:focus-visible {
        outline: 2px solid var(--teal);
        outline-offset: 4px;
      }

      .main {
        max-width: 72rem;
        margin: 0 auto;
        padding: 2.5rem 1rem;
      }
    `
  },
})

export default TwdApp
