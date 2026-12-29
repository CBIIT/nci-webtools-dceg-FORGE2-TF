import React from "react";
import ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { App } from "./app";

describe("App", () => {
  let container;

  beforeEach(() => {
    window.location.hash = "";
    container = document.createElement("div");
    document.body.appendChild(container);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it("renders the navigation and opens the home page", () => {
    act(() => {
      ReactDOM.render(<App />, container);
    });

    expect(window.location.hash).toBe("#/home");
    const links = Array.from(container.querySelectorAll("a.nav-link"));
    expect(links.map((link) => link.textContent)).toEqual([
      "Home",
      "FORGE2-TF",
    ]);
    expect(
      container.querySelector('img[alt="FORGE2-TF diagram"]')
    ).not.toBeNull();
  });
});
