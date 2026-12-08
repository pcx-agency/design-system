import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import { assertNoBreaches, openBrowser, openPage, pagePaths } from "./pages.ts";

const isGilroyLoaded = function isGilroyLoaded() {
  return [...document.fonts].some(
    (font) =>
      font.family.replace(/["']/g, "") === "Gilroy" && font.status === "loaded",
  );
};

// The lines of the quiet sentences: the lead of a section, the description of a row, the
// words beside an example and the description of a field, in the muted ink of the body or the
// small style. None ends with one word alone on its last line, and the line under a name of one
// line is not as wide as the name.
const measureLines = function measureLines() {
  const found: string[] = [];
  // The lines of an element, each with its words and its two ends. A word joins the line
  // before it when its middle stands within that line, so a code name with a box of its own
  // height does not start a line of its own.
  const linesOf = (element: Element) => {
    const lines: {
      words: number;
      bottom: number;
      left: number;
      right: number;
    }[] = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (
      let node = walker.nextNode();
      node !== null;
      node = walker.nextNode()
    ) {
      if (node.parentElement?.closest(".sr-only") !== null) continue;
      for (const word of (node.textContent ?? "").matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const rectangles = [...range.getClientRects()].filter(
          (box) => box.width > 0,
        );
        for (const box of rectangles) {
          let line = lines.at(-1);
          if (line === undefined || (box.top + box.bottom) / 2 > line.bottom) {
            line = {
              words: 0,
              bottom: box.bottom,
              left: box.left,
              right: box.right,
            };
            lines.push(line);
          }
          line.bottom = Math.max(line.bottom, box.bottom);
          line.left = Math.min(line.left, box.left);
          line.right = Math.max(line.right, box.right);
        }
        const last = lines.at(-1);
        if (rectangles.length > 0 && last !== undefined) last.words += 1;
      }
    }
    return lines;
  };
  for (const element of document.querySelectorAll(
    "main :is(p, span, dd, dt, li)",
  )) {
    const name = typeof element.className === "string" ? element.className : "";
    if (!/(^|\s)text-(small|body)(\s|\/|$)/.test(name)) continue;
    if (!name.includes("text-muted-ink")) continue;
    if (!element.checkVisibility({ visibilityProperty: true })) continue;
    const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
    const lines = linesOf(element);
    const section = element.closest("section[id]")?.id ?? "the page";
    if (lines.length >= 2 && lines.at(-1)?.words === 1) {
      found.push(
        `${section}: "${text.slice(0, 60)}" ends with one word alone on its last line`,
      );
    }
    // Two neighboring lines of the same width read as one block.
    const above = element.previousElementSibling;
    if (above === null || !/^H[2-6]$/.test(above.tagName)) continue;
    const [nameLine, ...moreNameLines] = linesOf(above);
    const first = lines[0];
    if (
      nameLine === undefined ||
      moreNameLines.length > 0 ||
      first === undefined
    ) {
      continue;
    }
    const nameWidth = nameLine.right - nameLine.left;
    if (Math.abs(nameWidth - (first.right - first.left)) < 4) {
      const title = (above.textContent ?? "").trim();
      found.push(
        `${section}: the name "${title}" and the line under it have the same width`,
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

// Where a line breaks depends on the letters, so the lines are only measured in Gilroy. On a
// machine without its files each page says so and is skipped.
describe(
  "the lines of the quiet sentences break well at 1440 pixels",
  { concurrency: 4 },
  () => {
    for (const pagePath of pagePaths) {
      test(pagePath, async (testContext) => {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        const page = await openPage(context, pagePath);
        if (!(await page.evaluate(isGilroyLoaded))) {
          await context.close();
          testContext.skip(
            "Gilroy is not loaded, so the lines are not measured",
          );
          return;
        }
        const breaches = await page.evaluate(measureLines);
        await context.close();
        assertNoBreaches(breaches, pagePath);
      });
    }
  },
);
