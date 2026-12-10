import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import { assertNoBreaches, openBrowser, openPage } from "./pages.ts";

// In forced colors, such as the high contrast themes of Windows, the browser paints every
// background in the ground of the system, so the parts give each state they draw by a fill a
// color of the system instead. On the pages of those parts, the piece in each state is asked
// for the color the browser really gives it, in a dark and a light system theme.

type Expected = {
  // The piece in its state, the first one of the page that matches.
  selector: string;
  // A pseudo-element of the piece, such as "::after".
  pseudo?: string;
  property: "backgroundColor" | "outlineColor" | "color";
  // The name of the color of the system it takes.
  color: string;
};

const expected: Record<string, Expected[]> = {
  "/components/switch": [
    {
      selector:
        "[data-slot=switch][data-checked]:not([data-disabled]):not([aria-invalid])",
      property: "backgroundColor",
      color: "Highlight",
    },
    {
      selector:
        "[data-slot=switch][data-unchecked]:not([data-disabled]) > [data-slot=switch-thumb]",
      property: "backgroundColor",
      color: "CanvasText",
    },
  ],
  "/components/radio-group": [
    {
      selector:
        "[data-slot=radio-group-item][data-checked]:not([data-disabled]) [data-slot=radio-group-indicator] > span",
      property: "backgroundColor",
      color: "HighlightText",
    },
  ],
  "/components/check": [
    {
      selector:
        "[data-slot=check][data-indeterminate]:not([data-disabled]) [data-slot=check-indicator] > span",
      property: "backgroundColor",
      color: "HighlightText",
    },
  ],
  "/components/toggle": [
    {
      selector: "[data-slot=toggle][data-pressed]:not([data-disabled])",
      property: "backgroundColor",
      color: "Highlight",
    },
  ],
  "/components/tabs": [
    {
      selector: "[data-slot=tabs-indicator]",
      property: "outlineColor",
      color: "Highlight",
    },
  ],
  "/components/progress": [
    {
      selector: "[data-slot=progress-indicator]",
      property: "backgroundColor",
      color: "Highlight",
    },
  ],
  "/components/slider": [
    {
      selector: "[data-slot=slider-range]:not([data-disabled])",
      property: "backgroundColor",
      color: "Highlight",
    },
  ],
  "/components/menu": [
    {
      selector: "[data-slot=menu-radio-mark] i",
      property: "backgroundColor",
      color: "CanvasText",
    },
  ],
  "/components/command": [
    {
      selector: "[data-slot=command-item][data-highlighted]",
      property: "backgroundColor",
      color: "Highlight",
    },
    {
      selector: "[data-slot=command-item][data-highlighted]",
      property: "color",
      color: "HighlightText",
    },
  ],
  "/components/side-bar": [
    {
      selector: "[data-slot=side-bar-link][aria-current=page]",
      property: "backgroundColor",
      color: "Highlight",
    },
  ],
  "/components/pagination": [
    {
      selector: "[data-slot=pagination-link][aria-current=page]",
      property: "backgroundColor",
      color: "Highlight",
    },
  ],
  "/components/calendar": [
    {
      selector: "[data-slot=calendar-day][data-look=chosen] > button",
      property: "backgroundColor",
      color: "Highlight",
    },
    {
      selector:
        "[data-slot=calendar-day][data-today]:not([data-look=chosen]) > button",
      pseudo: "::after",
      property: "backgroundColor",
      color: "CanvasText",
    },
  ],
  "/components/table": [
    {
      selector: "[data-slot=table-row][data-selected]",
      property: "outlineColor",
      color: "Highlight",
    },
  ],
  "/components/separator": [
    {
      selector: "[data-slot=separator]",
      property: "backgroundColor",
      color: "CanvasText",
    },
  ],
  "/components/scroll-area": [
    {
      selector: "[data-slot=scroll-area-thumb]",
      property: "backgroundColor",
      color: "CanvasText",
    },
  ],
  "/components/skeleton": [
    {
      selector: "[data-slot=skeleton]",
      property: "backgroundColor",
      color: "GrayText",
    },
  ],
};

// Each expected piece, with what the browser gives it where it differs from the system color.
const measureColors = function measureColors(list: Expected[]) {
  const found: string[] = [];
  const probe = document.createElement("i");
  document.body.append(probe);
  for (const { selector, pseudo, property, color } of list) {
    const piece = document.querySelector(selector);
    if (piece === null) {
      found.push(`${selector}: not on the page`);
      continue;
    }
    probe.style.color = color;
    const wanted = getComputedStyle(probe).color;
    const given = getComputedStyle(piece, pseudo)[property];
    if (given !== wanted) {
      found.push(
        `${selector}${pseudo ?? ""}: ${property} is ${given}, not ${color} (${wanted})`,
      );
    }
  }
  probe.remove();
  return found;
};

let browser: Browser;
before(async () => {
  browser = await openBrowser();
});
after(async () => {
  await browser.close();
});

for (const scheme of ["dark", "light"] as const) {
  describe(
    `in forced colors with a ${scheme} system theme, each state keeps a color of the system`,
    { concurrency: 4 },
    () => {
      for (const [pagePath, list] of Object.entries(expected)) {
        test(pagePath, async () => {
          const context = await browser.newContext({
            viewport: { width: 1440, height: 900 },
            colorScheme: scheme,
            forcedColors: "active",
          });
          const page = await openPage(context, pagePath);
          const breaches = await page.evaluate(measureColors, list);
          await context.close();
          assertNoBreaches(breaches, `${pagePath} in forced colors`);
        });
      }
    },
  );
}
