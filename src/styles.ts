/**
 * Shared styles for the components. Each component renders in its own Shadow DOM,
 * so the styles are attached to every component template with `.css(sharedStyles)`.
 */
export const sharedStyles = `
  :host {
    --accent: #3b5bdb;
    --accent-dark: #2f49b0;
    --danger: #d6336c;
    --text: #1f2330;
    --text-dim: #5c6370;
    --line: #e3e6ee;
    --surface: #ffffff;
    --bg: #f5f6fa;

    display: block;
    color: var(--text);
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

  h1,
  h2,
  h3 {
    line-height: 1.2;
  }

  .home,
  .about {
    text-align: center;
    max-width: 44rem;
    margin: 3rem auto;
  }

  .home a {
    color: var(--accent);
    font-weight: 600;
  }

  .home-title {
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    margin: 0 0 1rem;
    color: var(--accent);
  }

  .lead {
    font-size: 1.25rem;
    color: var(--text-dim);
  }

  .todos-title {
    font-size: 2.25rem;
    margin: 0 0 1.5rem;
  }

  .todos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
    gap: 1.5rem;
    align-items: start;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 12px;
    padding: 1.25rem 1.5rem;
  }

  .card h2,
  .list h2 {
    margin: 0 0 1rem;
    font-size: 1.15rem;
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .field label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
  }

  .field input,
  .field textarea {
    width: 100%;
    padding: 0.6rem 1rem;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 6px;
    font: inherit;
    resize: vertical;
  }

  .field input:focus,
  .field textarea:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(59, 91, 219, 0.2);
  }

  .button {
    background: var(--accent);
    color: #fff;
    border: 0;
    border-radius: 6px;
    font: inherit;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    cursor: pointer;
  }

  .button:hover {
    background: var(--accent-dark);
  }

  .button-block {
    width: 100%;
  }

  .button-danger {
    background: transparent;
    border: 1px solid var(--danger);
    color: var(--danger);
    font-size: 0.8rem;
    padding: 0.35rem 0.75rem;
  }

  .button-danger:hover {
    background: rgba(214, 51, 108, 0.08);
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .list > h2 {
    margin: 0;
  }

  .todo-head {
    display: flex;
    gap: 0.75rem;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.5rem;
  }

  .todo-head h3 {
    margin: 0;
    flex: 1;
    font-size: 1.05rem;
    color: var(--accent);
  }

  .todo-description {
    margin: 0 0 0.5rem;
  }

  .todo-date,
  .muted {
    color: var(--text-dim);
    font-size: 0.875rem;
    margin: 0;
  }

  .center {
    text-align: center;
  }
`
