import { viewports } from "../visits.ts";
import type { Measure, ViewportName } from "../visits.ts";

// The header of every code block. The title keeps to its own box: a long name shortens with an
// ellipsis rather than reach past it. The gap of the header stands whole between the title and
// what follows it, the language, the result of a run or the actions, and the actions keep their
// place inside the header. The gap is read from the header, so no measure is typed here.
export const measureHeads = function measureHeads() {
  const found: string[] = [];
  const isSeen = (element: Element) => {
    const box = element.getBoundingClientRect();
    return (
      box.width > 1 &&
      box.height > 1 &&
      getComputedStyle(element).position !== "absolute"
    );
  };
  for (const header of document.querySelectorAll(
    "[data-slot=code-block-header]",
  )) {
    const title = header.querySelector(":scope > [data-slot=code-block-title]");
    if (title === null || !isSeen(title)) continue;
    const section = header.closest("section[id]")?.id ?? "the page";
    const name = (title.textContent ?? "").replace(/\s+/g, " ").trim();
    const titleBox = title.getBoundingClientRect();
    // The end of the title as it is drawn: the farthest of its pieces.
    let end = titleBox.left;
    for (const piece of title.querySelectorAll("*")) {
      if (isSeen(piece)) {
        end = Math.max(end, piece.getBoundingClientRect().right);
      }
    }
    if (end > titleBox.right + 0.5) {
      found.push(
        `${section}: the title "${name}" reaches ${String(Math.round(end - titleBox.right))} pixels past its box`,
      );
    }
    const gap = parseFloat(getComputedStyle(header).columnGap);
    const after = [...header.children]
      .slice([...header.children].indexOf(title) + 1)
      .find(isSeen);
    if (after !== undefined) {
      const room = after.getBoundingClientRect().left - end;
      if (room < gap - 0.5) {
        found.push(
          `${section}: the title "${name}" stands ${String(Math.round(room))} pixels from what follows it, under the gap of ${String(gap)}`,
        );
      }
    }
    const last = [...header.children].reverse().find(isSeen);
    const headerBox = header.getBoundingClientRect();
    if (
      last !== undefined &&
      last.getBoundingClientRect().right > headerBox.right + 0.5
    ) {
      found.push(
        `${section}: the end of the header of "${name}" reaches past it`,
      );
    }
  }
  return found;
};

const headsAt = function headsAt(viewport: ViewportName): Measure {
  const { width } = viewports[viewport];
  return {
    name: `the head of every code block keeps its gap at ${String(width)} pixels`,
    viewport,
    label: (pagePath) => `${pagePath} at ${String(width)} pixels`,
    read: (page) => page.evaluate(measureHeads),
  };
};

// The width of a broad screen, of two phones and of the narrowest phone still in use, where a
// long name has the least room.
export const heads = [
  headsAt("broad"),
  headsAt("phone390"),
  headsAt("phone360"),
  headsAt("phone320"),
];
