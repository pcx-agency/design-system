import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import { unrecorded } from "./exceptions.ts";
import { assertNoBreaches, openBrowser, openPage, pagePaths } from "./pages.ts";

// No text a person sees is under 12 pixels, and a sentence of the page is not under the body
// size, 16 pixels.
const measureSizes = function measureSizes() {
  const found: string[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const text = (node.textContent ?? "").replace(/\s+/g, " ").trim();
    const element = node.parentElement;
    if (text === "" || element === null) continue;
    if (element.closest("script, style, noscript, .sr-only") !== null) continue;
    const isSeen = element.checkVisibility({
      opacityProperty: true,
      visibilityProperty: true,
    });
    const box = element.getBoundingClientRect();
    if (!isSeen || box.width < 2 || box.height < 2) continue;
    const size = parseFloat(getComputedStyle(element).fontSize);
    const section = element.closest("section[id]")?.id ?? "the page";
    if (size < 12) {
      found.push(
        `${section}: "${text.slice(0, 50)}" is ${size} pixels, under 12`,
      );
    }
    // A sentence of the page itself is not under the body size: the lead of a section, the
    // description of a row and the words beside an example. What stands inside an example
    // follows the part it pictures: a part of the package, the control of a row, the figure of
    // the opening and the screen of the section In use. Code keeps its own size. The lead of
    // the opening and the rules are larger by design, so the size is a floor.
    if (element.closest("main") === null) continue;
    const example =
      "[data-slot], code, pre, kbd, samp, figure, li.grid > :first-child, #in-use > :last-child";
    if (element.closest(example) !== null) continue;
    // The message of a control is drawn as the Field part draws its message, in the small
    // size, though the page builds it. A control names it to be described by it.
    const message = element.closest("[id]");
    const describes =
      message === null
        ? null
        : document.querySelector(`[aria-describedby~="${message.id}"]`);
    if (describes !== null) continue;
    let block: Element = element;
    while (
      block.parentElement !== null &&
      getComputedStyle(block).display === "inline"
    ) {
      block = block.parentElement;
    }
    // A sentence ends with a stop and has four words or more.
    const sentence = (block.textContent ?? "").replace(/\s+/g, " ").trim();
    const isSentence =
      /[.!?]["”’)]?$/.test(sentence) && sentence.split(" ").length >= 4;
    if (isSentence && size < 16) {
      found.push(
        `${section}: the sentence "${sentence.slice(0, 60)}" is ${size} pixels, under the body size of 16`,
      );
    }
  }
  return found;
};

let browser: Browser;
before(async () => {
  browser = await openBrowser();
});
after(async () => {
  await browser.close();
});

for (const width of [1440, 360]) {
  describe(
    `the text of a page is large enough at ${width} pixels`,
    { concurrency: 4 },
    () => {
      for (const pagePath of pagePaths) {
        test(pagePath, async () => {
          const context = await browser.newContext({
            viewport: { width, height: 900 },
          });
          const page = await openPage(context, pagePath);
          const breaches = await page.evaluate(measureSizes);
          await context.close();
          assertNoBreaches(
            unrecorded("text sizes", pagePath, breaches),
            `${pagePath} at ${width} pixels`,
          );
        });
      }
    },
  );
}
