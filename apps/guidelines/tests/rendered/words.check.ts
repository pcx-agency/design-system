import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import { assertNoBreaches, openBrowser, openPage, pagePaths } from "./pages.ts";

// The words the bar refuses, each with what a page writes in its place. The rule on numbers
// (a number in digits is even or 5, and has no decimals) is not held here: the pages break it
// today in values they show, so it waits for a decision.
const wordsRefused: readonly (readonly [RegExp, string])[] = [
  [/\bhomepages?\b/i, 'write "Home" or "home page"'],
  [/\bsitemaps?\b/i, 'write "page list"'],
  [/\bwireframes?\b/i, 'write "layout"'],
  [/\bsubtitles?\b/i, 'write "sub-title"'],
  [/\bsubheadings?\b/i, 'write "sub-heading"'],
  [/\bdrop-?downs?\b/i, "name the part"],
  [/\bsub-?menus?\b/i, 'write "inner menu"'],
  [/\bcheckbox(es)?\b/i, 'write "check box"'],
  [/\bbreadcrumbs?\b/i, 'the part is the "Trail"'],
  [/\btext ?areas?\b/i, 'write "multi-line input"'],
  [/\bpopovers?\b/i, 'the part is the "Pop-up"'],
  [/\btooltips?\b/i, 'the part is the "Hint"'],
  [/\bsites?\b/i, 'write "website"'],
  [/\bcan ?not\b/i, `write "can't"`],
  [/\brenam(e|es|ed|ing)\b/i, "no example renames a thing"],
  [/\bfigma\b/i, "the team designs in code"],
  [/\bwork email\b/i, "no work email"],
  [/\bpasswords?\b/i, "no password example"],
  [/\be\.g\./i, "write it out in full words"],
  [/\betc\./i, "write it out in full words"],
  [/\binfo\b/i, 'write "information"'],
];

// Names the bar writes in one way only.
const exactNames = ["ID", "ShadCN", "PNPM"];

// The domain of every example.
const sampleDomain = "@studio.example";

// The text a person sees, piece by piece, with its section, and the placeholders of fields.
// Code is left out: it is written as the code is.
const collectText = function collectText() {
  const found: { section: string; text: string }[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const element = node.parentElement;
    const text = (node.textContent ?? "").replace(/\s+/g, " ").trim();
    if (element === null || text === "") continue;
    if (
      element.closest("script, style, noscript, code, pre, kbd, samp") !== null
    )
      continue;
    if (!element.checkVisibility({ visibilityProperty: true })) continue;
    found.push({
      section: element.closest("section[id]")?.id ?? "the page",
      text,
    });
  }
  for (const field of document.querySelectorAll("[placeholder]")) {
    if (!field.checkVisibility()) continue;
    found.push({
      section: field.closest("section[id]")?.id ?? "the page",
      text: field.getAttribute("placeholder") ?? "",
    });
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

describe("the words of a page follow the bar", { concurrency: 4 }, () => {
  for (const pagePath of pagePaths) {
    test(pagePath, async () => {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await openPage(context, pagePath);
      const pieces = await page.evaluate(collectText);
      await context.close();
      const breaches: string[] = [];
      for (const { section, text } of pieces) {
        const quote = `"${text.slice(0, 60)}"`;
        for (const [word, instead] of wordsRefused) {
          const match = word.exec(text);
          if (match !== null) {
            breaches.push(`${section}: "${match[0]}" in ${quote}, ${instead}`);
          }
        }
        for (const name of exactNames) {
          for (const match of text.matchAll(
            new RegExp(`\\b${name}s?\\b`, "gi"),
          )) {
            if (!match[0].startsWith(name)) {
              breaches.push(
                `${section}: "${match[0]}" in ${quote} is written ${name}`,
              );
            }
          }
        }
        for (const match of text.matchAll(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g)) {
          if (!match[0].endsWith(sampleDomain)) {
            breaches.push(
              `${section}: the address ${match[0]} is not of ${sampleDomain}`,
            );
          }
        }
      }
      assertNoBreaches(breaches, pagePath);
    });
  }
});
