import { after, before, describe, test } from "node:test";

import type { Browser, Page } from "playwright-core";

import { assertNoBreaches, openBrowser, openPage, pagePaths } from "./pages.ts";

// The roles a person acts on. Each needs a name a screen reader can say.
const rolesToName = new Set([
  "button",
  "checkbox",
  "combobox",
  "link",
  "listbox",
  "menuitem",
  "menuitemcheckbox",
  "menuitemradio",
  "option",
  "radio",
  "searchbox",
  "slider",
  "spinbutton",
  "switch",
  "tab",
  "textbox",
]);

const pictureRoles = new Set(["image", "img"]);

// Says where a node stands, in the page, from inside the page.
const describeNode = `function describeNode() {
  const section = this.closest("section[id]")?.id ?? "the page";
  return section + ": " + this.outerHTML.replace(/\\s+/g, " ").slice(0, 90);
}`;

// The roles and names Chrome itself works out for a screen reader, so the check needs no rules
// of its own for labels, legends or `aria-labelledby`. Chrome also leaves out a node in an inert
// picture.
const nodesWithoutName = async function nodesWithoutName(page: Page) {
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send("Accessibility.getFullAXTree");
  const found: string[] = [];
  for (const node of nodes) {
    const role = String(node.role?.value ?? "");
    if (node.ignored) continue;
    if (!rolesToName.has(role) && !pictureRoles.has(role)) continue;
    if (String(node.name?.value ?? "").trim() !== "") continue;
    let where = "the page";
    if (node.backendDOMNodeId !== undefined) {
      const { object } = await session.send("DOM.resolveNode", {
        backendNodeId: node.backendDOMNodeId,
      });
      const described = await session.send("Runtime.callFunctionOn", {
        objectId: object.objectId,
        functionDeclaration: describeNode,
        returnByValue: true,
      });
      where = String(described.result.value);
    }
    const kind = pictureRoles.has(role) ? "a picture" : `a ${role}`;
    found.push(`${kind} has no name, in ${where}`);
  }
  await session.detach();
  return found;
};

// One h1, headings that never skip a level, a link that skips to the content first, the
// landmarks of the frame, and no ID twice.
const measureStructure = function measureStructure() {
  const found: string[] = [];
  const isShown = (element: Element) =>
    element.checkVisibility() &&
    element.closest("[inert], [aria-hidden=true]") === null;
  const headings = [
    ...document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
  ].filter(isShown);
  const firsts = headings.filter((heading) => heading.tagName === "H1");
  if (firsts.length === 0) found.push("the page has no h1 heading");
  if (firsts.length > 1) found.push("the page has more than one h1 heading");
  let previous = 0;
  for (const heading of headings) {
    const level = Number(heading.tagName.slice(1));
    if (level > previous + 1) {
      const text = (heading.textContent ?? "").trim().slice(0, 50);
      const section = heading.closest("section[id]")?.id ?? "the page";
      found.push(
        `${section}: the heading "${text}" skips a level, an h${level} after an h${previous}`,
      );
    }
    previous = level;
  }
  // The skip link is the first thing a keyboard reaches, and it leads to the content.
  const first = document.querySelector(
    "a[href], button, input, select, textarea, [tabindex]",
  );
  const target = first?.getAttribute("href")?.slice(1) ?? "";
  if (
    first?.tagName !== "A" ||
    first.getAttribute("href")?.startsWith("#") !== true ||
    document.getElementById(target)?.tagName !== "MAIN"
  ) {
    found.push("the first link of the page does not skip to the content");
  }
  const landmarks = {
    "the top bar (header)": "body > header, [role=banner]",
    "the content (main)": "main",
    "the page links (nav)": "header nav",
  };
  for (const [name, selector] of Object.entries(landmarks)) {
    if (document.querySelector(selector) === null) {
      found.push(`the page has no landmark for ${name}`);
    }
  }
  if (document.querySelectorAll("main").length > 1) {
    found.push("the page has more than one main landmark");
  }
  const counts = new Map<string, number>();
  for (const element of document.querySelectorAll("[id]")) {
    counts.set(element.id, (counts.get(element.id) ?? 0) + 1);
  }
  for (const [id, count] of counts) {
    if (count > 1)
      found.push(`the ID "${id}" stands on the page more than once`);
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

describe("the structure of a page holds", { concurrency: 4 }, () => {
  for (const pagePath of pagePaths) {
    test(pagePath, async () => {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await openPage(context, pagePath);
      const breaches = await page.evaluate(measureStructure);
      breaches.push(...(await nodesWithoutName(page)));
      await context.close();
      assertNoBreaches(breaches, pagePath);
    });
  }
});
