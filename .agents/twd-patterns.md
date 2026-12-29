# TWD Project Patterns

## Project Configuration

- **Framework**: Hybrids (web components) + Vite
- **Vite base path**: /
- **Dev server port**: 5173
- **App URL**: http://localhost:5173
- **Dev command**: npm run dev
- **Default branch**: main
- **Entry point**: src/main.ts
- **Public folder**: public
- **Type-check command**: npm run type-check
- **Test lint**: npm run lint:twd
- **Closing run**: full suite

### Runner Commands

twd-cli drives its own headless browser and starts the app with `npm run dev:ci -- --strictPort` (`webServer` in `twd.config.json`). A dev server that is already up is used and left running.

```bash
# Run all tests
npm run test:ci

# Run specific tests by name (matches "suite > test", case-insensitive; repeatable)
npx twd-cli run --test "should display the todo list"
npx twd-cli run --test "should create" --test "should delete"

# Only the tests this branch added or changed
npx twd-cli run --changed-since origin/main

# Record a run to video (one clip per matched test, needs ffmpeg)
npx twd-cli run --record --test "should display the todo list"

# Lint TWD tests, applying the safe fixes (no dev server needed)
npx twd-lint --fix
```

Every run writes `.twd/report/`: `run.json` (the result), `summary.md` and `index.html`. The folder is replaced on each run.

## Standard Imports

```typescript
import { twd, userEvent, expect } from "twd-js";
import { describe, it, beforeEach, afterEach } from "twd-js/runner";
import { viewScreen, visitByLink } from "./support";
```

Tests live in `src/twd-tests/*.twd.test.ts`, with JSON mocks in `src/twd-tests/mocks/`.

## Queries: Shadow DOM

Every component renders in its own Shadow DOM, which `screenDom` and `twd.get` do not look into. Use `viewScreen(tag)` from `support.ts`: it waits for the view and returns Testing Library queries scoped to its shadow root.

```typescript
const screen = await viewScreen("todos-view");
const title = await screen.findByText("Learn TWD");
```

A component inside the view has its own shadow root. Pass its tag too: `viewScreen("todos-view", "todo-garden")`.

## Navigation

Do not use `twd.visit()`. It replaces `history.state`, where the Hybrids router keeps its stack, so the router throws and stays on the current view. Click the navigation links instead:

```typescript
await visitByLink("/");
await visitByLink("/todos");
```

Always go to Home first: the router keeps views in memory, so a click on the current view's link does not request its data again.

## Standard beforeEach / afterEach

```typescript
beforeEach(() => {
  twd.clearRequestMockRules();
  twd.clearComponentMocks();
});

afterEach(() => {
  twd.clearRequestMockRules();
});
```

The Hybrids store needs no reset. The `Todo` model (`src/models/todo.ts`) sets `cache: false`, so the list loads again each time the view connects, and `loose: true` loads it again after every `store.set`. Mock `GET /api/todos` with the new list before an action that changes a todo.

## API Service Types

Service/API types are located in: `src/api/`

Read files in this folder to understand endpoint URLs and response shapes when writing mock data.

## Contract Validation

`twd.config.json` validates mocks under `/api` against `contracts/todos-3.0.json` in strict `error` mode: a mock response that does not match the spec fails the run.
