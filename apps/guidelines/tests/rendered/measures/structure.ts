import type { Page } from "playwright-core";

import type { Measure } from "../visits.ts";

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

// The skip link is the first thing a keyboard reaches, and it leads to the content. Tab is
// pressed for real, so a link the keyboard never reaches does not count.
const firstStopSkips = async function firstStopSkips(page: Page) {
  await page.keyboard.press("Tab");
  return page.evaluate(() => {
    const stop = document.activeElement;
    const target = stop?.getAttribute("href")?.slice(1) ?? "";
    return (
      stop?.tagName === "A" &&
      stop.getAttribute("href")?.startsWith("#") === true &&
      document.getElementById(target)?.tagName === "MAIN"
    );
  });
};

// One h1 that comes first, headings that never skip a level, the landmarks of the frame and the
// links on to the pages around it, no ID twice, and the words on a control in its name. The
// headings of a picture count too: a screen reader passes an inert picture by, but the eye
// reads its headings in the outline of the page, so a heading in an example stands one level
// under the nearest heading of the page above it.
const measureStructure = function measureStructure() {
  const found: string[] = [];
  const headings = [
    ...document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
  ].filter((heading) => heading.checkVisibility());
  const firsts = headings.filter((heading) => heading.tagName === "H1");
  if (firsts.length === 0) found.push("the page has no h1 heading");
  if (firsts.length > 1) found.push("the page has more than one h1 heading");
  const [first] = headings;
  if (first !== undefined && first.tagName !== "H1") {
    const text = (first.textContent ?? "").trim().slice(0, 50);
    found.push(
      `the first heading "${text}" is an ${first.tagName.toLowerCase()}, not the h1`,
    );
  }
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
  const landmarks = {
    "the top bar (header)": "body > header, [role=banner]",
    "the content (main)": "main",
    "the page links (nav)": "header nav",
    // The end of every page leads on, to the page before it or after it.
    "the pages before and after (nav)":
      "main > nav[aria-label='Pages before and after'] a[href]",
  };
  for (const [name, selector] of Object.entries(landmarks)) {
    if (document.querySelector(selector) === null) {
      found.push(`the page has no landmark for ${name}`);
    }
  }
  if (document.querySelectorAll("main").length > 1) {
    found.push("the page has more than one main landmark");
  }
  // A control with words on it is named with those words, in the same order, so a person who
  // speaks to the computer can say what they see. A name may add to them, such as whose they are.
  // The words are the text a screen reader would read in it: a picture in it, such as the letter
  // of an avatar, is not a word. A field that shows its value, such as the trigger of a Select,
  // is named by its label, not by the value it shows.
  const controls = document.querySelectorAll(
    "button[aria-label]:not([role=combobox]), a[aria-label], [role=button][aria-label], [role=link][aria-label], [role=menuitem][aria-label], [role=tab][aria-label], [role=option][aria-label]",
  );
  const flat = (text: string) => text.replace(/\s+/g, " ").trim().toLowerCase();
  // Each piece of text is a word apart from the one before, except across a seam: a mark in a
  // long word of a code where a line may break, so the pieces on either side are one word.
  const wordsOn = (control: Element) => {
    let words = "";
    let isAfterSeam = false;
    const walker = document.createTreeWalker(
      control,
      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
    );
    for (
      let node = walker.nextNode();
      node !== null;
      node = walker.nextNode()
    ) {
      if (node instanceof Element) {
        if (node.matches("wbr[data-seam]")) isAfterSeam = true;
        continue;
      }
      const isPicture =
        node.parentElement?.closest("[aria-hidden=true], [role=img]") !== null;
      const isAway =
        node.parentElement !== null && !node.parentElement.checkVisibility();
      if (isPicture || isAway) continue;
      words += `${isAfterSeam ? "" : " "}${node.textContent ?? ""}`;
      isAfterSeam = false;
    }
    return flat(words);
  };
  for (const control of controls) {
    const isHeard =
      control.checkVisibility() &&
      control.closest("[inert], [aria-hidden=true]") === null;
    if (!isHeard) continue;
    const words = wordsOn(control);
    const name = flat(control.getAttribute("aria-label") ?? "");
    if (words !== "" && !name.includes(words)) {
      const section = control.closest("section[id]")?.id ?? "the page";
      found.push(
        `${section}: the name "${name}" does not hold the words "${words}" on the control`,
      );
    }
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

export const structure: Measure = {
  name: "the structure of a page holds",
  viewport: "broad",
  label: (pagePath) => pagePath,
  read: async (page) => [
    ...(await page.evaluate(measureStructure)),
    ...(await nodesWithoutName(page)),
  ],
  // Tab reaches the first stop only on a page nothing has touched, so it acts first.
  act: {
    turn: 1,
    run: async (page) =>
      (await firstStopSkips(page))
        ? []
        : ["the first stop of the keyboard does not skip to the content"],
  },
};
