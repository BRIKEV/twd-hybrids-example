import { twd, within } from "twd-js";

/**
 * Hybrids renders every component in its own Shadow DOM, and the router puts
 * the current view inside the <twd-app> shadow root:
 *
 *   <twd-app>
 *     #shadow-root
 *       <nav>...</nav>
 *       <main><todos-view>#shadow-root ...</todos-view></main>
 *
 * screenDom does not look inside shadow roots, so tests scope Testing Library
 * queries to the shadow root of the view they are testing.
 *
 * A component inside the view has a shadow root of its own. Pass its tag too:
 * viewScreen("todos-view", "todo-garden").
 */
export async function viewScreen(...tags: string[]) {
  const shadowRoot = await twd.waitFor(() => {
    let root = document.querySelector("twd-app")?.shadowRoot;
    for (const tag of tags) {
      root = root?.querySelector(tag)?.shadowRoot;
      if (!root) {
        throw new Error(`<${tag}> is not rendered yet`);
      }
    }
    return root;
  });
  return within(shadowRoot as unknown as HTMLElement);
}

/**
 * The Hybrids router keeps its stack in history.state. twd.visit() calls
 * history.pushState({}, ...), which replaces that stack, so the router throws
 * and stays on the current view. Navigate the way a user does instead: click
 * the link in the app navigation, which lives in the <twd-app> shadow root.
 */
export async function visitByLink(path: "/" | "/about" | "/todos") {
  const link = await twd.waitFor(() => {
    const app = document.querySelector("twd-app");
    const anchors = Array.from(app?.shadowRoot?.querySelectorAll("nav a") ?? []) as HTMLAnchorElement[];
    const found = anchors.find((a) => new URL(a.href).pathname === path);
    if (!found) {
      throw new Error(`No navigation link for ${path}`);
    }
    return found;
  });
  link.click();
  await twd.wait(50);
}
