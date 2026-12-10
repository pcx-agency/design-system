import { viewports } from "../visits.ts";
import type { Measure } from "../visits.ts";

// The top bar holds the pages, the sections of the page and the theme switch inside the frame,
// between its two paddings. The frame is no wider on a wider window, so a link too many pushes
// the last piece of the bar past its padding, into the margin of the page, and nothing scrolls
// sideways to say so.
const measureBar = function measureBar() {
  const bar = document.querySelector("header > div");
  if (bar === null) return ["the page has no top bar"];
  const style = getComputedStyle(bar);
  const box = bar.getBoundingClientRect();
  const left = box.left + Number.parseFloat(style.paddingLeft);
  const right = box.right - Number.parseFloat(style.paddingRight);
  const found: string[] = [];
  for (const piece of bar.children) {
    const own = piece.getBoundingClientRect();
    if (own.width === 0 || own.height === 0) continue;
    if (own.left >= left - 0.5 && own.right <= right + 0.5) continue;
    const text = (piece.textContent ?? "").replace(/\s+/g, " ").trim();
    found.push(
      `the top bar: "${text.slice(0, 40)}" reaches from ${Math.round(own.left)} to ${Math.round(own.right)}, and the bar has room from ${Math.round(left)} to ${Math.round(right)}`,
    );
  }
  return found;
};

const { width } = viewports.broad;

// Measured where the bar holds the most: the pages and the sections side by side. How wide a
// word is depends on its letters, so the bar is only measured in Gilroy.
export const bar: Measure = {
  name: `the top bar holds its links inside the frame at ${width} pixels`,
  viewport: "broad",
  withoutGilroy: "the width of the top bar",
  label: (pagePath) => `${pagePath} at ${width} pixels`,
  read: (page) => page.evaluate(measureBar),
};
