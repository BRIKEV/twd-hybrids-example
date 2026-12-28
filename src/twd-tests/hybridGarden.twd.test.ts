import { twd, userEvent, expect } from "twd-js";
import { describe, it, beforeEach, afterEach } from "twd-js/runner";
import gardenTodos from "./mocks/gardenTodos.json";
import { viewScreen, visitByLink } from "./support";

const [soil, seeds, water] = gardenTodos;

const mockTodos = (response: typeof gardenTodos) =>
  twd.mockRequest("getTodoList", { method: "GET", url: "/api/todos", response, status: 200 });

const openTodos = async () => {
  await visitByLink("/");
  await visitByLink("/todos");
  await twd.waitForRequest("getTodoList");
};

describe("Hybrid garden", () => {
  beforeEach(async () => {
    twd.clearRequestMockRules();
    twd.clearComponentMocks();
    await mockTodos(gardenTodos);
  });

  afterEach(() => {
    twd.clearRequestMockRules();
  });

  it("should bloom as todos are completed", async () => {
    await twd.mockRequest("completeSeeds", {
      method: "PATCH",
      url: "/api/todos/2",
      response: { ...seeds, done: true },
      status: 200,
    });
    await twd.mockRequest("completeWater", {
      method: "PATCH",
      url: "/api/todos/3",
      response: { ...water, done: true },
      status: 200,
    });
    await openTodos();
    const page = await viewScreen("todos-view");
    // The garden is a component inside the view, with its own Shadow DOM
    const garden = await viewScreen("todos-view", "todo-garden");
    await garden.findByText("1 of 3 in bloom");
    await garden.findByRole("img", { name: "Plant the seeds: growing" });

    // The store loads the list again after every change
    await mockTodos([soil, { ...seeds, done: true }, water]);
    await userEvent.click(await page.findByRole("checkbox", { name: "Complete Plant the seeds" }));
    const rule = await twd.waitForRequest("completeSeeds");
    expect(rule.request).to.deep.equal({ done: true });
    await garden.findByRole("img", { name: "Plant the seeds: in bloom" });
    await garden.findByText("2 of 3 in bloom");
    expect(garden.queryByRole("status")).to.equal(null);

    await mockTodos([soil, { ...seeds, done: true }, { ...water, done: true }]);
    await userEvent.click(await page.findByRole("checkbox", { name: "Complete Water the pots" }));
    await twd.waitForRequest("completeWater");
    const celebration = await garden.findByRole("status");
    twd.should(celebration, "contain.text", "Full bloom!");
    await garden.findByText("3 of 3 in bloom");
  });

  it("should close the flower when a todo is reopened", async () => {
    await twd.mockRequest("reopenSoil", {
      method: "PATCH",
      url: "/api/todos/1",
      response: { ...soil, done: false },
      status: 200,
    });
    await openTodos();
    const page = await viewScreen("todos-view");
    const garden = await viewScreen("todos-view", "todo-garden");
    await garden.findByRole("img", { name: "Dig the soil: in bloom" });

    await mockTodos([{ ...soil, done: false }, seeds, water]);
    const checkbox = await page.findByRole("checkbox", { name: "Complete Dig the soil" });
    await userEvent.click(checkbox);
    const rule = await twd.waitForRequest("reopenSoil");
    expect(rule.request).to.deep.equal({ done: false });

    await garden.findByRole("img", { name: "Dig the soil: growing" });
    await garden.findByText("0 of 3 in bloom");
    twd.should(checkbox, "have.attr", "aria-checked", "false");
  });

  it("should keep the plant growing and explain when the update fails", async () => {
    await twd.mockRequest("completeSeeds", {
      method: "PATCH",
      url: "/api/todos/2",
      response: null,
      status: 500,
    });
    await openTodos();
    const page = await viewScreen("todos-view");
    const garden = await viewScreen("todos-view", "todo-garden");

    await userEvent.click(await page.findByRole("checkbox", { name: "Complete Plant the seeds" }));
    await twd.waitForRequest("completeSeeds");
    const alert = await page.findByRole("alert");
    twd.should(alert, "have.text", 'Could not update "Plant the seeds". Try again.');
    await garden.findByRole("img", { name: "Plant the seeds: growing" });
    await garden.findByText("1 of 3 in bloom");

    // Coming back to the page clears the message
    await openTodos();
    const reopened = await viewScreen("todos-view");
    await reopened.findByRole("checkbox", { name: "Complete Plant the seeds" });
    expect(reopened.queryByRole("alert")).to.equal(null);
  });
});
