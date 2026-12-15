import { color } from "@pcx.agency/design-system/color";
import { logoMeasures } from "@pcx.agency/design-system/logo";

import {
  fine,
  level,
  measure,
  placeIn,
  ruleOf,
  squares,
  viewBoxOf,
} from "./logo-lines";
import type { View } from "./logo-lines";
import { Section } from "./section";

const { logo } = color;

// The mark at its smallest height, in pixels: one unit of the drawing is one pixel.
const high = logoMeasures.smallest;
const shrink = high / logo.height;
const wide = logo.width * shrink;
const thick = logoMeasures.bar * shrink;

// The window of the drawing, in whole pixels. Every eighth line of the grid is stronger, and
// the mark stands on those lines: its top, its middle and its foot each lie on one.
const step = 8;
const view: View = { left: 0, top: 0, width: step * 8, height: step * 4 };
const place = placeIn(view);
const mark = { left: step * 2, top: step };
const foot = mark.top + high;

// Whole pixels along a measure, each a tick.
const ticks = Array.from({ length: high - 1 }, (_, index) => index + 1);

// The measure of the height stands before the mark, and the measure of a bar after it.
const rules = { height: mark.left - 4, bar: mark.left + wide + 4 };
const ruleLines = [
  ruleOf({
    from: { x: rules.height, y: mark.top },
    to: { x: rules.height, y: foot },
    tick: 0.5,
    marks: ticks,
  }),
  ruleOf({
    from: { x: rules.bar, y: foot - thick },
    to: { x: rules.bar, y: foot },
    tick: 0.5,
  }),
].join("");

// How thick a bar of the mark is at that height, in whole pixels it is over.
const over = Math.floor(thick);

// The mark is never placed small on this page. Its smallest size is drawn enlarged, on the
// pixels it would fill.
export const LogoSizes = function LogoSizes() {
  return (
    <Section
      id="smallest-size"
      title="Smallest size"
      text={`The mark is never drawn under ${high} pixels high, except inside the icon of a browser tab. At that height a bar of the mark is still over ${over} pixels thick.`}
      isFlush>
      <div
        role="img"
        aria-label={`The mark at ${high} pixels high, enlarged on a grid of pixels.`}
        className="relative grow overflow-hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={viewBoxOf(view)}
          className="block h-auto w-full"
          aria-hidden="true">
          <path className={fine} d={squares(view, 1, step)} />
          <path className={level} d={squares(view, step)} />
          <path
            d={logo.path}
            transform={`translate(${mark.left} ${mark.top}) scale(${shrink}) translate(${-logo.left} ${-logo.top})`}
            className="fill-ink"
          />
          <path className={measure} d={ruleLines} />
        </svg>
        <span
          className="absolute -translate-1/2 -rotate-90 bg-ground px-1.5 label whitespace-nowrap max-phone:hidden"
          style={place(rules.height - 1.6, mark.top + high / 2)}
          aria-hidden="true">
          {high} pixels
        </span>
        <span
          className="absolute -translate-y-1/2 bg-ground px-1.5 label whitespace-nowrap max-phone:hidden"
          style={place(rules.bar + 1.2, foot - thick / 2)}
          aria-hidden="true">
          Over {over} pixels
        </span>
        <span
          className="absolute right-frame-padding bottom-5 bg-ground px-1.5 label whitespace-nowrap"
          aria-hidden="true">
          One square to a pixel
        </span>
      </div>
    </Section>
  );
};
