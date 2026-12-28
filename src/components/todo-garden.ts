import { define, html, svg } from 'hybrids'
import type { Todo } from '../api/todos'

interface TodoGarden extends HTMLElement {
  todos: Todo[]
}

// Every flower is a hybrid: its petals mix two colors.
const HYBRIDS = [
  ['#62bdd5', '#ff8fab'],
  ['#ffd166', '#ff7b54'],
  ['#c39bff', '#62bdd5'],
  ['#ff8fab', '#ffd166'],
  ['#8ce99a', '#c39bff'],
]

const PETALS = Array.from({ length: 10 }, (_, index) => index * 36)
const FALLING_PETALS = Array.from({ length: 18 }, (_, index) => index)

function plant(todo: Todo, index: number) {
  const [first, second] = HYBRIDS[index % HYBRIDS.length]
  return html`
    <li class="${{ plant: true, bloom: todo.done }}" style="${{ '--delay': `${index * -0.7}s` }}">
      <svg
        viewBox="0 0 120 150"
        role="img"
        aria-label="${`${todo.title}: ${todo.done ? 'in bloom' : 'growing'}`}"
      >
        <g class="sway">
          <path class="stem" d="M60 145 C58 120 63 95 60 55" />
          <path class="leaf leaf-left" d="M60 118 C42 118 32 106 28 94 C46 94 58 102 60 118Z" />
          <path class="leaf leaf-right" d="M60 104 C78 104 88 92 92 80 C74 80 62 88 60 104Z" />
          <g class="flower">
            ${PETALS.map(
              (angle, petal) => svg`
                <ellipse
                  cx="60"
                  cy="29"
                  rx="9"
                  ry="21"
                  fill="${petal % 2 ? second : first}"
                  transform="${`rotate(${angle} 60 52)`}"
                />
              `,
            )}
            <circle cx="60" cy="52" r="11" fill="#fff3c4" />
          </g>
          <path class="bud" d="M60 82 C50 74 52 62 60 54 C68 62 70 74 60 82Z" fill="${first}" />
        </g>
      </svg>
      <span class="name">${todo.title}</span>
    </li>
  `.key(todo.id)
}

const TodoGarden = define<TodoGarden>({
  tag: 'todo-garden',
  // Two parameters and no default: Hybrids reads the function's length to know
  // that the property can be set from outside.
  todos: (_: TodoGarden, value?: Todo[]) => value || [],
  render: ({ todos }) => {
    const blooming = todos.filter((todo) => todo.done).length
    const fullBloom = todos.length > 0 && blooming === todos.length

    return html`
      <section class="${{ garden: true, full: fullBloom }}" aria-label="Todo garden">
        <div class="head">
          <h2>Hybrid garden</h2>
          <p>
            ${todos.length === 0
              ? 'Create a todo to plant your first seed.'
              : `${blooming} of ${todos.length} in bloom`}
          </p>
        </div>

        <ul class="plants">
          ${todos.map(plant)}
        </ul>

        ${fullBloom &&
        html`
          <div class="petals" aria-hidden="true">
            ${FALLING_PETALS.map(
              (index) => html`
                <i
                  style="${{
                    left: `${(index * 37) % 100}%`,
                    background: HYBRIDS[index % HYBRIDS.length][index % 2],
                    'animation-delay': `${(index % 6) * 0.18}s`,
                  }}"
                ></i>
              `,
            )}
            <b>🦋</b>
          </div>
          <p class="celebration" role="status"><strong>Full bloom!</strong> Every todo is done.</p>
        `}
      </section>
    `.css`
      :host {
        display: block;
        margin-bottom: 1.5rem;
      }

      .garden {
        position: relative;
        overflow: hidden;
        padding: 1.25rem 1.5rem 0;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: linear-gradient(#17263a, #1c3a4d 70%, #1f4a4a);
        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.18);
      }

      /* A warm light that fades in when everything is in bloom */
      .garden::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 50% 110%, rgba(255, 209, 102, 0.4), transparent 65%);
        opacity: 0;
        transition: opacity 1s;
      }

      .garden.full::before {
        opacity: 1;
      }

      .head {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        gap: 0 1rem;
        align-items: baseline;
        justify-content: space-between;
      }

      h2 {
        margin: 0;
        font-size: 1.35rem;
        font-weight: 600;
        color: #fff;
      }

      p {
        margin: 0;
      }

      .plants {
        position: relative;
        display: flex;
        justify-content: space-evenly;
        gap: 0.5rem;
        margin: 0 -1.5rem;
        padding: 0.5rem 1.5rem 0.75rem;
        list-style: none;
        background: linear-gradient(transparent calc(100% - 2.9rem), #3a2b2a 0);
      }

      .plant {
        display: flex;
        flex: 0 1 11rem;
        flex-direction: column;
        align-items: center;
        min-width: 0;
      }

      svg {
        width: 100%;
        height: 10.5rem;
        overflow: visible;
      }

      .name {
        max-width: 100%;
        padding-top: 0.6rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.875rem;
        font-weight: 600;
      }

      .stem {
        fill: none;
        stroke: #5fbf77;
        stroke-width: 5;
        stroke-linecap: round;
      }

      .leaf {
        fill: #4aa564;
      }

      .sway,
      .flower,
      .bud,
      .leaf {
        transform-box: view-box;
      }

      /* Growing: the whole plant is small and the flower is closed */
      .sway {
        transform: scale(0.6);
        transform-origin: 60px 145px;
        transition: transform 0.7s cubic-bezier(0.3, 1.5, 0.5, 1);
      }

      .flower {
        opacity: 0;
        transform: scale(0) rotate(-120deg);
        transform-origin: 60px 52px;
        transition: transform 0.9s cubic-bezier(0.3, 1.5, 0.5, 1) 0.15s, opacity 0.2s 0.15s;
      }

      .bud {
        transform-origin: 60px 68px;
        transition: transform 0.3s, opacity 0.3s;
      }

      .bloom .sway {
        transform: scale(1);
        animation: sway 3.5s ease-in-out var(--delay) infinite alternate;
      }

      .bloom .flower {
        opacity: 1;
        transform: none;
      }

      .bloom .bud {
        opacity: 0;
        transform: scale(0.3);
      }

      .celebration {
        position: relative;
        margin: 0 -1.5rem;
        padding: 0.8rem 1rem;
        text-align: center;
        color: #2b2013;
        background: linear-gradient(90deg, #62bdd5, #ffd166, #ff8fab);
        animation: rise 0.5s cubic-bezier(0.3, 1.4, 0.5, 1);
      }

      .petals {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .petals i {
        position: absolute;
        top: -1.5rem;
        width: 0.7rem;
        height: 1.1rem;
        border-radius: 80% 0 80% 0;
        opacity: 0;
        animation: fall 2.4s linear 2;
      }

      .petals b {
        position: absolute;
        top: 35%;
        left: -3rem;
        font-size: 1.8rem;
        animation: flutter 4.5s ease-in-out 0.2s both;
      }

      @keyframes sway {
        from {
          rotate: -2.5deg;
        }
        to {
          rotate: 2.5deg;
        }
      }

      @keyframes rise {
        from {
          transform: translateY(100%);
        }
      }

      @keyframes fall {
        0% {
          opacity: 1;
        }
        80% {
          opacity: 1;
        }
        100% {
          opacity: 0;
          transform: translate(3rem, 22rem) rotate(540deg);
        }
      }

      @keyframes flutter {
        25% {
          top: 15%;
        }
        50% {
          top: 40%;
        }
        75% {
          top: 10%;
        }
        100% {
          top: 25%;
          left: 105%;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        *,
        *::before {
          animation: none !important;
          transition: none !important;
        }
      }
    `
  },
})

export default TodoGarden
