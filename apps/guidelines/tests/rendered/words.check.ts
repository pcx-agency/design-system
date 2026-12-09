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
  [/\buprights?\b/i, 'write "vertical"'],
];

// Names the bar writes in one way only.
const exactNames = ["ID", "ShadCN", "PNPM"];

// The domain of every example.
const sampleDomain = "@studio.example";

// The text a person sees, piece by piece, with its section, and the placeholders of fields.
// Code is left out: it is written as the code is. The pieces of one block of text are also
// read as one line, so a phrase is found where a part of it stands in bold or in a link.
const collectText = function collectText() {
  const found: { section: string; text: string }[] = [];
  const lines = new Map<Element, { pieces: number; text: string }>();
  const nearestBlock = (element: Element) => {
    let block = element;
    while (
      block.parentElement !== null &&
      getComputedStyle(block).display.startsWith("inline")
    ) {
      block = block.parentElement;
    }
    return block;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const element = node.parentElement;
    const raw = node.textContent ?? "";
    const text = raw.replace(/\s+/g, " ").trim();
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
    const block = nearestBlock(element);
    const line = lines.get(block) ?? { pieces: 0, text: "" };
    lines.set(block, { pieces: line.pieces + 1, text: line.text + raw });
  }
  for (const [block, line] of lines) {
    if (line.pieces < 2) continue;
    found.push({
      section: block.closest("section[id]")?.id ?? "the page",
      text: line.text.replace(/\s+/g, " ").trim(),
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
      // A breach found in a piece and again in the line of its block is said once.
      const breaches: string[] = [];
      const said = new Set<string>();
      const say = (key: string, breach: string) => {
        if (said.has(key)) return;
        said.add(key);
        breaches.push(breach);
      };
      for (const { section, text } of pieces) {
        const quote = `"${text.slice(0, 60)}"`;
        for (const [word, instead] of wordsRefused) {
          const match = word.exec(text);
          if (match !== null) {
            say(
              `${section} ${match[0]} ${instead}`,
              `${section}: "${match[0]}" in ${quote}, ${instead}`,
            );
          }
        }
        for (const name of exactNames) {
          for (const match of text.matchAll(
            new RegExp(`\\b${name}s?\\b`, "gi"),
          )) {
            if (!match[0].startsWith(name)) {
              say(
                `${section} ${match[0]} ${name}`,
                `${section}: "${match[0]}" in ${quote} is written ${name}`,
              );
            }
          }
        }
        for (const match of text.matchAll(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g)) {
          if (!match[0].endsWith(sampleDomain)) {
            say(
              `${section} ${match[0]}`,
              `${section}: the address ${match[0]} is not of ${sampleDomain}`,
            );
          }
        }
      }
      assertNoBreaches(breaches, pagePath);
    });
  }
});
