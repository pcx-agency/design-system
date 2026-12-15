import {
  canvas,
  frameOf,
  platformOrigin,
  projectPoint,
} from "@pcx.agency/design-system/illustration";
import type { LatticePoint } from "@pcx.agency/design-system/illustration";
import { openBook } from "@pcx.agency/design-system/illustration/drawing/open-book";
import { OpenBook } from "@pcx.agency/design-system/illustration/open-book";
import type { CSSProperties } from "react";

import { line, placeIn, round } from "./logo-lines";
import type { View } from "./logo-lines";
import { Section } from "./section";

// The window of the drawing with its names: the frame of the illustration, with room at each
// side for a name, in the pixels of the canvas.
const side = 140;
const frame = frameOf(openBook);
const view: View = {
  left: -side,
  top: frame.top,
  width: canvas.width + side * 2,
  height: frame.height,
};

// The names and their lines are in the quiet ink of the page, never in a brand color, so they
// never stand beside the one color of the drawing.
const leader = `${line} fill-none stroke-muted-ink stroke-(length:--line-hairline)`;
const dot = `${line} fill-ground stroke-muted-ink stroke-(length:--line-strong)`;
const place = placeIn(view);

// The three parts of every illustration, each named at the end of a short line from a place
// on it: the platform to the left, the subject and the accent to the right.
const parts = [
  {
    key: "platform",
    name: "Platform",
    text: "The same thin square under every subject. Its two sides take the brand color.",
    at: [-20, 38, 0],
    toward: -side + 12,
  },
  {
    key: "subject",
    name: "Subject",
    text: "One true thing, large in the middle, in the tones of paper.",
    at: [-6, -20, 8],
    toward: canvas.width + side - 12,
  },
  {
    key: "accent",
    name: "Accent",
    text: "A few parts in the one brand color, such as the boards and the ribbon of the book.",
    at: [30, 0, 0],
    toward: canvas.width + side - 12,
  },
] as const satisfies readonly {
  key: string;
  name: string;
  text: string;
  at: LatticePoint;
  toward: number;
}[];

// The room at each side of the drawing, as a share of the window, for the names.
const sideRoom = {
  "--side": `${String(round((side / view.width) * 100))}%`,
} as CSSProperties;

const marks = parts.map((part) => {
  const [x, y] = projectPoint(platformOrigin, part.at);
  return { ...part, x: round(x), y: round(y) };
});

// The system of an illustration: the open book, large, with its three parts named round it, as
// the Logo page names the parts of the mark. On a phone the names leave the drawing, and the
// list under it says the same.
export const IllustrationSystem = function IllustrationSystem() {
  return (
    <Section
      id="the-system"
      title="The system"
      text="Every illustration is built from three parts, and only these three."
      isFlush>
      <div className="relative px-frame-padding pt-10">
        <div className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`${String(view.left)} ${String(view.top)} ${String(view.width)} ${String(view.height)}`}
            className="absolute inset-0 h-full w-full max-phone:hidden"
            aria-hidden="true">
            {marks.map((mark) => (
              <g key={mark.key}>
                <path
                  className={leader}
                  d={`M${String(mark.x)} ${String(mark.y)}H${String(mark.toward)}`}
                />
                <circle className={dot} cx={mark.x} cy={mark.y} r={5} />
              </g>
            ))}
          </svg>
          <div className="mx-(--side) max-phone:mx-0" style={sideRoom}>
            <OpenBook title="An open book on its platform, with its platform, its subject and its accent named" />
          </div>
          {marks.map((mark) => (
            <span
              key={mark.key}
              className={`absolute -translate-y-1/2 bg-ground px-1.5 label whitespace-nowrap text-ink max-phone:hidden ${mark.toward < 0 ? "" : "-translate-x-full"}`}
              style={place(mark.toward + Math.sign(mark.toward) * 4, mark.y)}
              aria-hidden="true">
              {mark.name}
            </span>
          ))}
        </div>
      </div>
      <dl className="mt-10 grid grid-cols-3 border-t border-line max-narrow:grid-cols-1">
        {parts.map((part, index) => (
          <div
            key={part.key}
            className={`border-line px-frame-padding pt-6 pb-8 ${index === 0 ? "" : "border-l max-narrow:border-t max-narrow:border-l-0"}`}>
            <dt className="text-heading text-ink">{part.name}</dt>
            <dd className="mt-1.5 text-reading text-pretty text-muted-ink">
              {part.text}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};
