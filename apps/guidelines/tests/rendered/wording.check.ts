import { after, before, describe, test } from "node:test";

import type { Browser, Page } from "playwright-core";

import { unrecorded } from "./exceptions.ts";
import { assertNoBreaches, openBrowser, openPage, pagePaths } from "./pages.ts";

// The surfaces whose description fills a line or two of them, so it is a full sentence too.
const surfaces = [
  "dialog",
  "alert-dialog",
  "sheet",
  "drawer",
  "pop-up",
  "hover-card",
];

// The thin sentences inside a root: a description of a surface, and any text that ends with a
// stop, such as a lead, a caption or a message. Labels, titles, names of buttons and rows of a
// menu are short by nature, so they are left out.
const measureWording = function measureWording(selector: string) {
  const found: string[] = [];
  const short =
    "h1, h2, h3, h4, h5, h6, button, a, label, legend, dt, th, code, pre, kbd";
  const roles =
    "[role=button], [role=menuitem], [role=option], [role=tab], .sr-only";
  for (const root of document.querySelectorAll(selector)) {
    for (const element of root.querySelectorAll("*")) {
      if (!element.checkVisibility({ visibilityProperty: true })) continue;
      if (getComputedStyle(element).display === "inline") continue;
      if (element.closest(`${short}, ${roles}, [data-slot$=-title]`) !== null)
        continue;
      // A block that holds blocks of text is measured in those blocks.
      const holdsBlocks = [...element.children].some(
        (child) =>
          getComputedStyle(child).display !== "inline" &&
          (child.textContent ?? "").trim() !== "",
      );
      if (holdsBlocks) continue;
      const text = (element.textContent ?? "").replace(/\s+/g, " ").trim();
      const isDescription = element.matches("[data-slot$=-description]");
      const isSentence = /[.!?]["”’)]?$/.test(text);
      if (text === "" || (!isDescription && !isSentence)) continue;
      if (text.split(" ").length < 6) {
        const section = element.closest("section[id]")?.id ?? "the page";
        const kind = isDescription ? "the description" : "the sentence";
        found.push(`${section}: ${kind} "${text}" has fewer than six words`);
      }
    }
  }
  return found;
};

const thinSentences = function thinSentences(page: Page, rootSelector: string) {
  return page.evaluate(measureWording, rootSelector);
};

// Opens each surface the page offers, the way a person does, and measures the words in it. A
// trigger in a picture of a state is inert and opens nothing.
const thinSentencesInSurfaces = async function thinSentencesInSurfaces(
  page: Page,
) {
  const found: string[] = [];
  const triggers = page.locator(
    surfaces
      .map((name) => `main [data-slot=${name}-trigger]:not([inert] *)`)
      .join(", "),
  );
  const count = await triggers.count();
  for (let index = 0; index < count; index += 1) {
    const trigger = triggers.nth(index);
    if (!(await trigger.isVisible())) continue;
    const slot = (await trigger.getAttribute("data-slot")) ?? "";
    const content = `[data-slot=${slot.replace(/-trigger$/, "-content")}]:not([inert] *)`;
    await trigger.scrollIntoViewIfNeeded();
    if (slot === "hover-card-trigger") await trigger.hover();
    else await trigger.click();
    const opened = page.locator(content).last();
    await opened.waitFor({ state: "visible", timeout: 5000 });
    const section = await trigger.evaluate(
      (element) => element.closest("section[id]")?.id ?? "the page",
    );
    for (const breach of await thinSentences(page, content)) {
      found.push(
        `${section}, in the open ${slot.replace(/-trigger$/, "")}: ${breach}`,
      );
    }
    await page.keyboard.press("Escape");
    await page.mouse.move(0, 0);
    await opened.waitFor({ state: "hidden", timeout: 5000 });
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

describe("the wording of a page is full", { concurrency: 4 }, () => {
  for (const pagePath of pagePaths) {
    test(pagePath, async () => {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await openPage(context, pagePath);
      const breaches = await thinSentences(page, "main");
      breaches.push(...(await thinSentencesInSurfaces(page)));
      await context.close();
      assertNoBreaches(unrecorded("wording", pagePath, breaches), pagePath);
    });
  }
});
