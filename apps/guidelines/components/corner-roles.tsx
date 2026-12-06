import { layout } from "@pcx-agency/design-system/layout";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";

type Radius = (typeof layout.radii)[number];

// The color of each shape: blue for what is pressed, purple for a field, pink for a tag.
const fills: Record<Radius["key"], string> = {
  control: "bg-action",
  field: "bg-brand-field inner-ring",
  pill: "bg-highlight",
};

// Lines between the cells: three columns, then one below the narrow width.
const borders = [
  "",
  "border-l max-narrow:border-t max-narrow:border-l-0",
  "border-l max-narrow:border-t max-narrow:border-l-0",
];

const cell = "border-line px-frame-padding py-14 max-tablet:py-9";

const sizeOf = function sizeOf(radius: Radius): string {
  return radius.isFull ? "Full" : `${radius.pixels}px`;
};

// The room between the two shapes of the nested figure, in pixels: the step of space its
// classes name.
const room = 16;

// The same shape with each corner, one cell for each. Below them, a shape inside another
// shows how a nested corner is found.
export const CornerRoles = function CornerRoles() {
  return (
    <Section
      id="corners"
      title="Corners"
      text={`${inWords(layout.radii.length)} corners, each named for what takes it. Control and Field are continuous curves where the browser can draw them.`}
      isFlush>
      <div className="grid grid-cols-3 max-narrow:grid-cols-1">
        {layout.radii.map((radius, index) => (
          <article
            key={radius.key}
            className={`${cell} ${borders[index] ?? ""}`}>
            <div
              className={`h-28 ${radius.utility} ${fills[radius.key]}`}
              aria-hidden="true"
            />
            {/* The name and the size of the corner share a line, like a name and its share. */}
            <div className="mt-6 flex items-baseline justify-between gap-3">
              <h3 className="text-heading text-ink">{radius.name}</h3>
              <p className="text-heading text-ink tabular-nums">
                {sizeOf(radius)}
              </p>
            </div>
            <div className="mt-1 flex">
              <CopyButton code={radius.utility} align="start" />
            </div>
            <p className="mt-4 text-small text-muted-ink">
              {radius.description}
            </p>
          </article>
        ))}
      </div>
      <article className="grid grow grid-cols-3 border-t border-line max-narrow:grid-cols-1">
        {/* The room between the two shapes is the measured space, so it takes the highlight hatch. */}
        <div className={`col-span-2 max-narrow:col-span-1 ${cell}`}>
          <div
            className="h-44 rounded-field p-4 hatch-highlight inner-ring max-phone:h-36"
            role="img"
            aria-label={`A shape inside another, with ${room} pixels between the two. The curves of the two corners run side by side.`}>
            <div className="h-full rounded-field-in-4 bg-ground inner-ring" />
          </div>
        </div>
        <div className={`${cell} ${borders[1]}`}>
          <h3 className="text-heading text-ink">Nested</h3>
          <div className="mt-1 flex">
            <CopyButton code="rounded-field-in-4" align="start" />
          </div>
          <p className="mt-4 text-small text-muted-ink">
            A corner inside another takes the radius of the outer one, less the
            room between the two. Here the room is {room} pixels.
          </p>
        </div>
      </article>
    </Section>
  );
};
