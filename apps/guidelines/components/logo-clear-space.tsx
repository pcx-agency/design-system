import { color } from "@pcx-agency/design-system/color";
import { logoMeasures } from "@pcx-agency/design-system/logo";

import { bar } from "./logo";
import {
  guide,
  line,
  measure,
  placeIn,
  round,
  ruleOf,
  viewBoxOf,
} from "./logo-lines";
import type { View } from "./logo-lines";
import { inBars } from "./logo-words";
import { Section } from "./section";

const { logo } = color;
const { width, height } = logo;

// The room the mark keeps on every side, in the units of the logo.
const room = bar * logoMeasures.clearSpace;

// The window of the drawing: the mark, its clear space, and air around both.
const air = { x: bar * 3.25, y: bar * 2.5 };
const view: View = {
  left: -room - air.x,
  top: -room - air.y,
  width: width + (room + air.x) * 2,
  height: height + (room + air.y) * 2,
};
const place = placeIn(view);

// A box of the drawing, as the place and the size CSS gives a layer.
const layer = function layer(
  left: number,
  top: number,
  layerWidth: number,
  layerHeight: number,
) {
  return {
    ...place(left, top),
    width: `${round((layerWidth / view.width) * 100)}%`,
    height: `${round((layerHeight / view.height) * 100)}%`,
  };
};

// The edges of the mark run on through its clear space, so each corner of the space is a
// square of one bar.
const edges = [
  `M0 ${-room}V${height + room}`,
  `M${width} ${-room}V${height + room}`,
  `M${-room} 0H${width + room}`,
  `M${-room} ${height}H${width + room}`,
].join("");

// Two measures of one bar, each beside a corner square: one along the top, one down the side.
const away = bar * 0.45;
const tick = bar / 6;
const rules = [
  ruleOf({
    from: { x: -room, y: -room - away },
    to: { x: 0, y: -room - away },
    tick,
  }),
  ruleOf({
    from: { x: width + room + away, y: height },
    to: { x: width + room + away, y: height + room },
    tick,
  }),
].join("");

const name = inBars(room);
const names = [
  {
    key: "top",
    x: -room / 2,
    y: -room - away - bar * 0.5,
    look: "-translate-1/2",
  },
  {
    key: "side",
    x: width + room + away + bar * 0.35,
    y: height + room / 2,
    look: "-translate-y-1/2",
  },
];

// The clear space of the mark: a hatched band, one bar wide, on every side of it.
export const LogoClearSpace = function LogoClearSpace() {
  return (
    <Section
      id="clear-space"
      title="Clear space"
      text={`Nothing stands closer to the mark than ${name.toLowerCase()}, the thickness of its bracket.`}
      isFlush>
      <div
        role="img"
        aria-label={`The mark with a hatched band around it, ${name.toLowerCase()} wide on every side.`}
        className="relative grow overflow-hidden">
        <i
          className="absolute hatch-frame"
          style={layer(-room, -room, width + room * 2, height + room * 2)}
          aria-hidden="true"
        />
        <i
          className="absolute bg-ground"
          style={layer(0, 0, width, height)}
          aria-hidden="true"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={viewBoxOf(view)}
          className="relative block h-auto w-full"
          aria-hidden="true">
          <path className={guide} d={edges} />
          <rect
            className={`${line} fill-none stroke-frame-ink stroke-(length:--line-hairline)`}
            x={-room}
            y={-room}
            width={width + room * 2}
            height={height + room * 2}
          />
          <path d={logo.path} className="fill-ink" />
          <path className={measure} d={rules} />
        </svg>
        {names.map((entry) => (
          <span
            key={entry.key}
            className={`absolute label whitespace-nowrap max-phone:hidden ${entry.look}`}
            style={place(entry.x, entry.y)}
            aria-hidden="true">
            {name}
          </span>
        ))}
      </div>
    </Section>
  );
};
