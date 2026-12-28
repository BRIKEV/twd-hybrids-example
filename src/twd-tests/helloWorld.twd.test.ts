import { twd, userEvent } from "twd-js";
import { describe, it } from "twd-js/runner";
import { viewScreen, visitByLink } from "./support";

describe("Hello World Page", () => {
  it("should display the welcome title and counter button", async () => {
    await visitByLink("/");
    const screen = await viewScreen("home-view");

    const title = await screen.findByText("Welcome to TWD");
    twd.should(title, "be.visible");

    const counterButton = await screen.findByText("Count is 0");
    twd.should(counterButton, "be.visible");

    await userEvent.click(counterButton);
    twd.should(counterButton, "have.text", "Count is 1");

    await userEvent.click(counterButton);
    twd.should(counterButton, "have.text", "Count is 2");

    await userEvent.click(counterButton);
    twd.should(counterButton, "have.text", "Count is 3");
  });

  it("should navigate to the about page", async () => {
    await visitByLink("/about");
    const screen = await viewScreen("about-view");

    const title = await screen.findByText("This is an about page");
    twd.should(title, "be.visible");
  });
});
