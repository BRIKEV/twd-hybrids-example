# twd-hybrids-example

A showcase [Hybrids](https://hybrids.js.org) + Vite application demonstrating in-browser testing with [TWD (Test While Developing)](https://twd.dev/). This project includes a small todo list application with test coverage using TWD. It follows the same shape as [twd-vue-example](https://github.com/BRIKEV/twd-vue-example).

## About TWD

[TWD (Test While Developing)](https://twd.dev/) is an in-browser testing framework for Vite apps. Tests run inside the real app, and a Service Worker mocks the API so tests do not depend on a backend. This project shows how TWD works with a Hybrids application, including components that render in the Shadow DOM.

## Features

- **Hybrids + TypeScript**: Web components defined as plain objects with `define` and `html` tagged templates, with no Hybrids Vite plugin needed
- **Shadow DOM**: Every component attaches its styles with `.css`, so Hybrids renders it in its own Shadow DOM
- **Hybrids router**: Home, About and Todos views with `router` and `router.connect`, each view with its own `url`
- **Hybrids store**: The todo list is a store model connected to the API with `store.connect` (`list` loads the todos, `set` creates or deletes one)
- **Todo Application**: Todo list with create, read and delete operations against an API
- **TWD Testing**: In-browser tests demonstrating TWD with Hybrids and the Shadow DOM
- **Contract Testing**: Mocks are validated against an OpenAPI contract, and CI posts the contract report on pull requests
- **PR Recordings**: Label a pull request `record` to get a video of the TWD tests the branch added
- **Mock API Server**: JSON Server for local development

## Project Structure

```
src/
├── views/           # View components (home-view, about-view, todos-view)
├── models/          # Hybrids store model for todos, connected to the API
├── api/             # API client functions used by the store
├── styles.ts        # Shared styles attached to each view
├── app.ts           # <twd-app>: layout with the navigation and the router
└── twd-tests/       # TWD in-browser tests
    ├── support.ts   # Helpers for the Shadow DOM and the Hybrids router
    ├── helloWorld.twd.test.ts
    └── todoList.twd.test.ts
contracts/
└── todos-3.0.json   # OpenAPI contract used to validate the mocks
.github/workflows/
├── twd-tests.yml    # Runs the tests and comments the contract report on PRs
└── twd-record.yml   # Records the PR tests when the PR is labeled "record"
```

## Testing with TWD

This project includes TWD tests for:
- **Home Page**: Counter button functionality and navigation to the About page
- **Todo List**: CRUD operations (Create, Read, Delete) with mock API requests

The tests mock `GET /api/todos`, `POST /api/todos` and `DELETE /api/todos/:id` with `twd.mockRequest`, so they pass without the JSON Server running.

### Shadow DOM

Hybrids renders a component in the Shadow DOM when its root template has styles or slots. `screenDom` does not look inside shadow roots, so the tests scope Testing Library queries to the shadow root of the view, with `within` from `twd-js`:

```typescript
import { within } from "twd-js";

// The router renders the view inside the <twd-app> shadow root.
const app = document.querySelector("twd-app");
const view = app.shadowRoot.querySelector("todos-view");
const screen = within(view.shadowRoot as unknown as HTMLElement);

const title = await screen.findByText("Learn TWD");
```

`viewScreen(tag)` in `src/twd-tests/support.ts` waits until the view and its shadow root exist, then returns those scoped queries.

### Navigation

The Hybrids router keeps its stack in `history.state`. `twd.visit()` calls `history.pushState({}, ...)`, which replaces that stack, so the router throws and stays on the current view. The tests navigate the way a user does, by clicking the links in the app navigation with `visitByLink(path)` from `src/twd-tests/support.ts`.

The router also keeps views in memory, so clicking the Todos link while already on the Todos page does not reload the list. Each todo test goes to Home first and then to Todos, so the view connects again and requests `GET /api/todos`.

## Contract Testing

`twd.config.json` validates mocks under `/api` against `contracts/todos-3.0.json` in strict `error` mode: a mock response that does not match the spec fails the run. Each run prints the contract validation summary.

On pull requests, `.github/workflows/twd-tests.yml` runs the tests with `contract-report: 'true'`, so the contract validation summary is posted as a comment on the PR.

## PR Recordings

`.github/workflows/twd-record.yml` records videos of the tests. Open a pull request and add the `record` label: the workflow records the TWD tests that the branch added or changed, uploads the clips as an artifact, and comments the download link on the PR. It then removes the label, so adding it again records a new run.

To record locally (needs ffmpeg):

```sh
npx twd-cli run --record --test "should display the todo list"
```

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run serve:dev
```

This command runs both the development server and the mock API server in parallel. The app will be available at `http://localhost:5173` and the API at `http://localhost:3001`. The TWD sidebar appears in the dev server, where you can run the tests from the browser.

### Run Tests with TWD

```sh
npx twd-cli run
```

`twd-cli` starts the Vite dev server from `twd.config.json` and runs the tests headlessly.

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Other Commands

- **Type Check**: `npm run type-check` - Run TypeScript type checking
- **Preview**: `npm run preview` - Preview the production build
- **API Server**: `npm run serve` - Run the mock API server only
- **Dev Server**: `npm run dev` - Run the Vite dev server only
- **Lint TWD Tests**: `npm run lint:twd` - Lint the TWD tests with twd-lint
