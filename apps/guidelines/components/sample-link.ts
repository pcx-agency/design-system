import type { MouseEvent } from "react";

// The links of the examples. A link of an example has a real address in form, so a browser, a
// search engine and a screen reader all take it for the link it is. The address is on a domain
// kept for examples, which leads nowhere, and a press stays on the page.

// The address of a page of the imaginary website of the examples.
export const sampleAddress = function sampleAddress(path = "/") {
  return `https://studio.example${path}`;
};

// Keeps a press on a sample link on the page. It goes on the link as `onClick`.
export const stayOnPage = function stayOnPage(event: MouseEvent<HTMLElement>) {
  event.preventDefault();
};
