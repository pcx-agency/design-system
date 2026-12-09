import { after, before, describe, test } from "node:test";

import type { Browser, Page } from "playwright-core";

import { unrecorded } from "./exceptions.ts";
import {
  assertNoBreaches,
  openBrowser,
  openPage,
  pagePaths,
  servesGilroy,
  skipsWithoutGilroy,
} from "./pages.ts";

// The examples of a section and the rows of its lists: where they stand in their room.
const measurePlaces = function measurePlaces() {
  const found: string[] = [];
  const isSeen = (element: Element) => {
    const box = element.getBoundingClientRect();
    return (
      box.width > 0 &&
      box.height > 0 &&
      element.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      })
    );
  };
  const nameOf = (element: Element) =>
    `<${element.tagName.toLowerCase()}> "${(element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 40)}"`;
  // The drawn extent of a block: from the first to the last thing it draws, its letters, its marks
  // and its lines, so the empty room of a box does not count as filled.
  const drawnExtent = (block: Element) => {
    let left = Infinity;
    let right = -Infinity;
    let isText = true;
    for (const leaf of [block, ...block.querySelectorAll("*")]) {
      if (!isSeen(leaf)) continue;
      const style = getComputedStyle(leaf);
      const hasText = [...leaf.childNodes].some(
        (node) =>
          node.nodeType === Node.TEXT_NODE &&
          (node.textContent ?? "").trim() !== "",
      );
      const hasLine = ["Top", "Right", "Bottom", "Left"].some(
        (side) =>
          parseFloat(
            style.getPropertyValue(`border-${side.toLowerCase()}-width`),
          ) > 0,
      );
      const isDrawn = leaf.matches(
        "svg, img, input, select, textarea, button, canvas",
      );
      if (hasText) {
        const range = document.createRange();
        range.selectNodeContents(leaf);
        for (const rectangle of range.getClientRects()) {
          if (rectangle.width < 1) continue;
          left = Math.min(left, rectangle.left);
          right = Math.max(right, rectangle.right);
        }
      }
      if (isDrawn || hasLine) {
        isText = false;
        const box = leaf.getBoundingClientRect();
        left = Math.min(left, box.left);
        right = Math.max(right, box.right);
      }
    }
    return { left, right, isText };
  };
  for (const section of document.querySelectorAll("main section[id]")) {
    const body = section.children[1];
    if (body === undefined) continue;
    const box = body.getBoundingClientRect();
    const style = getComputedStyle(body);
    const start = box.left + parseFloat(style.paddingLeft);
    const end = box.right - parseFloat(style.paddingRight);
    const room = end - start;
    // An example fills its room, or stands in its middle with equal room at its two sides.
    // Words alone, such as the head of a screen, start at the start like any text.
    // A block beside another is a cell of a grid, and the cells share the room between them.
    const blocks = [...body.children].filter(isSeen);
    const isBeside = (block: Element) =>
      blocks.some((other) => {
        if (other === block) return false;
        const one = block.getBoundingClientRect();
        const two = other.getBoundingClientRect();
        return one.top < two.bottom - 1 && two.top < one.bottom - 1;
      });
    for (const block of blocks) {
      if (block.matches("h1, h2, h3, h4, h5, h6, p, ul, ol") || isBeside(block))
        continue;
      const drawn = drawnExtent(block);
      if (drawn.isText || drawn.left === Infinity) continue;
      const roomBefore = drawn.left - start;
      const roomAfter = end - drawn.right;
      if (
        Math.max(roomBefore, roomAfter) > room * 0.15 &&
        Math.abs(roomBefore - roomAfter) > 12
      ) {
        found.push(
          `${section.id}: ${nameOf(block)} has ${Math.round(roomBefore)} pixels of room before it and ${Math.round(roomAfter)} after it`,
        );
      }
    }
  }
  // A list of rows: the names share one left edge. In a list built from the shared row, with
  // its control in the first column and its words in the second, the controls also stand in
  // one column of one width, and each stands on the middle line of its words.
  for (const list of document.querySelectorAll(
    "main section[id] :is(ul, ol)",
  )) {
    const rows = [...list.children].filter(
      (row) =>
        row.matches("li") &&
        isSeen(row) &&
        row.querySelector("h3, h4") !== null,
    );
    // Rows stand under one another. Items beside one another are cells of a grid.
    const starts = new Set(
      rows.map((row) => Math.round(row.getBoundingClientRect().left)),
    );
    if (rows.length < 2 || starts.size > 1) continue;
    const section = list.closest("section[id]")?.id ?? "";
    const names = rows.map((row) => row.querySelector("h3, h4") as Element);
    const edges = names.map((name) => name.getBoundingClientRect().left);
    if (Math.max(...edges) - Math.min(...edges) > 1) {
      const all = names.map(nameOf).join(", ");
      found.push(
        `${section}: the names of a list start at different edges: ${all}`,
      );
    }
    const isRowShared = rows.every(
      (row) =>
        row.matches("li.grid") &&
        row.children[1]?.contains(row.querySelector("h3, h4")) === true,
    );
    if (!isRowShared) continue;
    const columns = rows.map((row) =>
      Math.round((row.children[0] as Element).getBoundingClientRect().width),
    );
    if (new Set(columns).size > 1) {
      found.push(
        `${section}: the controls of a list stand in columns of different widths`,
      );
    }
    for (const row of rows) {
      const control = (row.children[0] as Element).getBoundingClientRect();
      const words = (row.children[1] as Element).getBoundingClientRect();
      // Only a control beside its words shares their middle line.
      if (control.right > words.left) continue;
      const miss = Math.abs(
        (control.top + control.bottom) / 2 - (words.top + words.bottom) / 2,
      );
      if (miss > 1) {
        const name = nameOf(row.querySelector("h3, h4") as Element);
        found.push(
          `${section}: the control of ${name} is off the middle line of its words`,
        );
      }
    }
  }
  return found;
};

// A section whose head reads out what the pointer or the keyboard is on keeps its height
// while a person moves through its controls, so nothing under it jumps.
const measureSteadySections = async function measureSteadySections(page: Page) {
  const found: string[] = [];
  const sections = page.locator(
    "main section[id]:has(> div:first-child [aria-live])",
  );
  const count = await sections.count();
  for (let index = 0; index < count; index += 1) {
    const section = sections.nth(index);
    const id = (await section.getAttribute("id")) ?? "";
    const controls = section.locator(
      ":scope > div:last-child ul :is(button, [role=checkbox], [role=radio], [role=switch], [role=slider]):not([disabled], [inert] *)",
    );
    const heights = new Set<number>();
    const total = await controls.count();
    for (let place = 0; place < total; place += 1) {
      const control = controls.nth(place);
      if (!(await control.isVisible())) continue;
      // The control stands in the middle of the window, clear of the bar at the top, where
      // the pointer rests on it and the keyboard moves to it.
      await control.evaluate((element) => {
        element.scrollIntoView({ block: "center", behavior: "instant" });
      });
      await control.hover({ force: true });
      await control.focus();
      heights.add(
        await section.evaluate((element) =>
          Math.round(element.getBoundingClientRect().height),
        ),
      );
    }
    if (heights.size > 1) {
      found.push(
        `${id}: the section changes its height between ${[...heights].join(" and ")} pixels while the pointer moves through its controls`,
      );
    }
  }
  return found;
};

let browser: Browser;
let isGilroyServed = false;
before(async () => {
  browser = await openBrowser();
  isGilroyServed = await servesGilroy(browser);
});
after(async () => {
  await browser.close();
});

// Where an example stands and how high a section is depend on the width of its words, so the
// room is only measured in Gilroy.
describe(
  "the examples of a page stand well in their room",
  { concurrency: 4 },
  () => {
    for (const pagePath of pagePaths) {
      test(pagePath, async (testContext) => {
        if (
          skipsWithoutGilroy(
            isGilroyServed,
            testContext,
            "the room of an example",
          )
        ) {
          return;
        }
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
        });
        const page = await openPage(context, pagePath);
        const breaches = await page.evaluate(measurePlaces);
        breaches.push(...(await measureSteadySections(page)));
        await context.close();
        assertNoBreaches(unrecorded("room", pagePath, breaches), pagePath);
      });
    }
  },
);
