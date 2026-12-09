import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import {
  assertNoBreaches,
  openBrowser,
  openPage,
  pagePaths,
  servesGilroy,
  skipsWithoutGilroy,
} from "./pages.ts";

// The page scrolls sideways, or something reaches past the window outside a box that scrolls
// or clips by itself.
const measureSideways = function measureSideways() {
  const found: string[] = [];
  const right = document.documentElement.clientWidth;
  const over = document.documentElement.scrollWidth - right;
  if (over > 0) found.push(`the page scrolls sideways by ${over} pixels`);
  for (const element of document.querySelectorAll("body *")) {
    const box = element.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue;
    if (box.left >= -0.5 && box.right <= right + 0.5) continue;
    // Inside a box that scrolls or clips by itself, a wide thing is by design, such as a long
    // trail in its own room.
    let frame = element.parentElement;
    let isHeld = false;
    while (frame !== null && frame !== document.body) {
      if (/auto|scroll|hidden|clip/.test(getComputedStyle(frame).overflowX)) {
        isHeld = true;
        break;
      }
      frame = frame.parentElement;
    }
    // A thing that is out of sight on purpose, such as the link that skips to the content
    // before it takes focus, pushes nothing.
    const style = getComputedStyle(element);
    if (isHeld || style.visibility === "hidden" || style.position === "fixed") {
      continue;
    }
    const section = element.closest("section[id]")?.id ?? "the page";
    const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
    found.push(
      `${section}: <${element.tagName.toLowerCase()}> "${text.slice(0, 40)}" reaches from ${Math.round(box.left)} to ${Math.round(box.right)}`,
    );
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

// The width of a broad screen, of two phones and of the narrowest phone still in use. How wide
// a word is depends on its letters, so the widths are only measured in Gilroy.
for (const width of [1440, 390, 360, 320]) {
  describe(
    `no page scrolls sideways at ${width} pixels`,
    { concurrency: 4 },
    () => {
      for (const pagePath of pagePaths) {
        test(pagePath, async (testContext) => {
          if (
            skipsWithoutGilroy(
              isGilroyServed,
              testContext,
              "the width of a page",
            )
          ) {
            return;
          }
          const isPhone = width < 768;
          const context = await browser.newContext({
            viewport: { width, height: 800 },
            isMobile: isPhone,
            hasTouch: isPhone,
          });
          const page = await openPage(context, pagePath);
          const breaches = await page.evaluate(measureSideways);
          await context.close();
          assertNoBreaches(breaches, `${pagePath} at ${width} pixels`);
        });
      }
    },
  );
}
