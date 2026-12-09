import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import { unrecorded } from "./exceptions.ts";
import { assertNoBreaches, openBrowser, openPage, pagePaths } from "./pages.ts";

let browser: Browser;
before(async () => {
  browser = await openBrowser();
});
after(async () => {
  await browser.close();
});

// The area that answers to a finger, around the middle of each control of the page.
const measureTouch = function measureTouch() {
  const found: string[] = [];
  const least = 44;
  // The area is measured out to 44 pixels at each side of the middle, so a wider one is shown
  // as it is: wide enough.
  const size = (pixels: number) =>
    pixels >= least ? "44 or more" : String(pixels);
  const controls = document.querySelectorAll(
    "a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=checkbox], [role=radio], [role=switch], [role=slider], [role=tab], [role=combobox], [role=menuitem]",
  );
  for (const control of controls) {
    if (control.closest("[inert], [aria-hidden=true]") !== null) continue;
    if (control.matches(":disabled, [aria-disabled=true], [data-disabled]"))
      continue;
    // A control inside a button or a link is pressed through the outer one. A control inside
    // a label is measured itself, and its label counts as part of its area.
    if (control.parentElement?.closest("button, a[href]") !== null) continue;
    if (
      !control.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      })
    ) {
      continue;
    }
    let box = control.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue;
    control.scrollIntoView({
      block: "center",
      inline: "center",
      behavior: "instant",
    });
    box = control.getBoundingClientRect();
    const middleX = box.left + box.width / 2;
    const middleY = box.top + box.height / 2;
    const owns = (x: number, y: number) => {
      const hit = document.elementFromPoint(x, y);
      if (hit === null) return false;
      if (hit === control || control.contains(hit)) return true;
      // A label answers for the control it names.
      const label = hit.closest("label");
      return (
        label !== null && (label.control === control || label.contains(control))
      );
    };
    // Something stands over the middle of the control, such as the bar at the top.
    if (!owns(middleX, middleY)) continue;
    const reach = (stepX: number, stepY: number) => {
      let steps = 0;
      while (
        steps < least &&
        owns(middleX + stepX * (steps + 1), middleY + stepY * (steps + 1))
      ) {
        steps += 1;
      }
      return steps;
    };
    const height = reach(0, -1) + reach(0, 1) + 1;
    const width = reach(-1, 0) + reach(1, 0) + 1;
    if (height < least || width < least) {
      // The name a person reads or hears: its words, or the label of a mark it holds.
      const words = [
        control.getAttribute("aria-label"),
        control.textContent,
        control.querySelector("[aria-label]")?.getAttribute("aria-label"),
        control.querySelector("title")?.textContent,
      ].find((text) => (text ?? "").trim() !== "");
      const name = (words ?? "").replace(/\s+/g, " ").trim().slice(0, 30);
      const where = control.closest("section[id]")?.id ?? "the page";
      const slot =
        control.closest("[data-slot]")?.getAttribute("data-slot") ?? "";
      found.push(
        `${where}: <${control.tagName.toLowerCase()}${slot === "" ? "" : ` ${slot}`}> "${name}" takes a press in ${size(width)} by ${size(height)} pixels`,
      );
    }
  }
  return found;
};

// On a phone, with a finger, every control takes a press within 44 pixels each way. The area
// is the real one that answers: the page is asked which element stands under each point around
// the middle of a control, so a larger area drawn by a pseudo-element counts, and a neighbor
// that covers part of it does not.
describe(
  "a control takes a press within 44 pixels at 360 pixels",
  { concurrency: 4 },
  () => {
    for (const pagePath of pagePaths) {
      test(pagePath, async () => {
        const context = await browser.newContext({
          viewport: { width: 360, height: 800 },
          isMobile: true,
          hasTouch: true,
        });
        const page = await openPage(context, pagePath, { isCoarse: true });
        const breaches = await page.evaluate(measureTouch);
        await context.close();
        assertNoBreaches(
          unrecorded("touch", pagePath, breaches),
          `${pagePath} at 360 pixels`,
        );
      });
    }
  },
);
