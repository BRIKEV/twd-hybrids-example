/**
 * Shared styles for the components. Each component renders in its own Shadow DOM,
 * so the styles are attached to every component template with `.css(sharedStyles)`.
 * The colors are custom properties set in <twd-app>, inherited by every view.
 */
export const sharedStyles = `
  :host {
    display: block;
  }

  * {
    box-sizing: border-box;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  :focus-visible {
    outline: 2px solid var(--teal);
    outline-offset: 3px;
  }

  h1,
  h2,
  h3 {
    color: #fff;
    font-weight: 600;
    line-height: 1.2;
  }

  .home,
  .about {
    text-align: center;
    max-width: 44rem;
    margin: 3rem auto;
  }

  .home a {
    color: var(--teal);
    font-weight: 600;
  }

  .home-title {
    font-size: clamp(2.25rem, 6vw, 3.5rem);
    margin: 0 0 1.5rem;
    color: var(--teal);
  }

  .lead {
    margin: 0 0 1.5rem;
    padding: 1.25rem 1.5rem;
    font-size: 1.15rem;
    text-align: left;
    background: var(--surface-soft);
    border-left: 4px solid var(--blue);
    border-radius: 0 6px 6px 0;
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
    border-radius: 8px;
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.18);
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
    color: var(--text-dim);
    margin-bottom: 0.25rem;
  }

  .field input,
  .field textarea {
    width: 100%;
    padding: 0.6rem 1rem;
    color: var(--text);
    background: var(--surface-soft);
    border: 1px solid #4a5c7c;
    border-radius: 6px;
    font: inherit;
    resize: vertical;
  }

  .field input:focus,
  .field textarea:focus {
    outline: none;
    border-color: var(--teal);
    box-shadow: 0 0 0 3px rgba(98, 189, 213, 0.25);
  }

  .button {
    background: var(--blue);
    color: #fff;
    border: 0;
    border-radius: 6px;
    font: inherit;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    cursor: pointer;
    transition: background 0.2s;
  }

  .button:hover {
    background: #28638b;
  }

  .button-block {
    width: 100%;
  }

  .button-danger {
    background: transparent;
    border: 1px solid var(--pink);
    color: var(--pink);
    font-size: 0.8rem;
    padding: 0.35rem 0.75rem;
  }

  .button-danger:hover {
    background: rgba(255, 143, 171, 0.15);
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
    color: var(--teal);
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

  .error {
    margin: 0 0 1.5rem;
    color: var(--pink);
    font-weight: 600;
  }

  .todo-done h3 {
    color: var(--text-dim);
    text-decoration: line-through;
  }

  .todo-check {
    flex: none;
    width: 1.5rem;
    height: 1.5rem;
    padding: 0;
    border: 2px solid var(--teal);
    border-radius: 50%;
    background: transparent;
    color: var(--surface);
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1;
    cursor: pointer;
    transition: background 0.2s, box-shadow 0.2s;
  }

  .todo-check:hover {
    box-shadow: 0 0 0 4px rgba(98, 189, 213, 0.25);
  }

  .todo-check[aria-checked='true'] {
    background: var(--teal);
  }

  .todo-check[aria-checked='true']::before {
    content: '✓';
  }
`
