import { viewports } from "../visits.ts";
import type { Measure, ViewportName } from "../visits.ts";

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

const sidewaysAt = function sidewaysAt(viewport: ViewportName): Measure {
  const { width } = viewports[viewport];
  return {
    name: `no page scrolls sideways at ${width} pixels`,
    viewport,
    withoutGilroy: "the width of a page",
    label: (pagePath) => `${pagePath} at ${width} pixels`,
    read: (page) => page.evaluate(measureSideways),
  };
};

// The width of a broad screen, of two phones and of the narrowest phone still in use. How wide
// a word is depends on its letters, so the widths are only measured in Gilroy.
export const sideways = [
  sidewaysAt("broad"),
  sidewaysAt("phone390"),
  sidewaysAt("phone360"),
  sidewaysAt("phone320"),
];
