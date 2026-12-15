import { color } from "@pcx.agency/design-system/color";
import { Button } from "@pcx.agency/design-system/components/button";
import { layout } from "@pcx.agency/design-system/layout";
import { buttonMeasures } from "@pcx.agency/design-system/measures/button";
import { Fragment } from "react";

import {
  ContrastFigure,
  FigureForSystemColors,
  FigureForTouch,
  FocusFigure,
  MotionFigure,
} from "./accessibility-figures";
import { focusHeld } from "./focus-held";
import type { NoteSectionData } from "./note-blocks";
import { NoteOpening } from "./note-opening";
import { Highlight } from "./opening";
import { inWords } from "./opening-facts";

const strong = layout.lines.find((line) => line.key === "strong")?.pixels ?? 0;
const motion = layout.durations.motion.milliseconds;
const allowed = color.pairs.groups.reduce(
  (total, group) => total + group.pairs.length,
  0,
);
const refused = color.pairs.refused.length;

const facts = [
  { term: "Floor", detail: "AA" },
  { term: "Themes", detail: "Two" },
  { term: "Lines", detail: "Three to one" },
  { term: "Touch", detail: `${buttonMeasures.touch} pixels` },
  { term: "Focus", detail: `${inWords(strong)} pixels` },
  { term: "Motion", detail: `${String(motion)} milliseconds` },
];

// What the package holds the button of the figure to, as an inspector of a browser lists it:
// its name, its role, then its focus, its press and its contrast, each read from the package.
const held = [
  { term: "Name", detail: "Save the project" },
  { term: "Role", detail: "Button" },
  {
    term: "Focus",
    detail: `A line of ${inWords(strong).toLowerCase()} pixels, set apart`,
  },
  { term: "Press", detail: `${buttonMeasures.touch} pixels on a touch screen` },
  { term: "Contrast", detail: "AA on its fill, in both themes" },
];

// The figure: one real button with its focus line, at its own size, and beside it what the
// package holds it to. The button is a picture, so it takes no focus and no press; the list
// says the same in words. No guide and no box: the two stand in the middle of the cell, with
// the same room around them.
export const AccessibilityOpening = function AccessibilityOpening() {
  return (
    <NoteOpening
      title="Accessibility"
      lead={
        <Fragment>
          What the package holds to, each claim backed by a test or a check.
          Text reaches <Highlight>AA in both themes</Highlight>.
        </Fragment>
      }
      facts={facts}
      caption="One button, and what it is held to"
      figure={
        <div className="grid h-full min-h-[280px] grid-cols-[minmax(0,4fr)_minmax(0,6fr)] items-center gap-10 px-frame-padding py-12 max-phone:grid-cols-1 max-phone:gap-8">
          <div className="flex justify-center" inert aria-hidden>
            <Button className={focusHeld}>Save the project</Button>
          </div>
          <dl className="grid">
            {held.map((fact) => (
              <div
                key={fact.term}
                className="grid grid-cols-[88px_minmax(0,2fr)] items-baseline gap-x-4 border-t border-dashed border-line py-2.5 first:border-t-0">
                <dt className="label">{fact.term}</dt>
                <dd className="text-reading text-ink">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      }
    />
  );
};

export const accessibilitySections: readonly NoteSectionData[] = [
  {
    id: "contrast",
    title: "Contrast",
    text: "Every pair of text and ground that the package allows reaches WCAG AA, in the light and the dark theme.",
    figure: {
      caption:
        "The words on each brand color, with the level and the ratio each reaches",
      content: <ContrastFigure />,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "Text roles",
            detail:
              "Ink, soft ink, muted ink, action and selection ink reach the AA floor of four and a half on their ground, in each theme. Each is opaque, so no text depends on what stands behind it.",
          },
          {
            term: "Filled fields",
            detail:
              "The letters on each brand fill, on the strong fill beside it, and on the ink fields reach AA in each theme.",
          },
          {
            term: "Colored ink",
            detail:
              "The ink of each color reaches AA on the ground and on its own strongest wash, so a quiet part stays readable under the pointer.",
          },
          {
            term: "Pairs of the Color page",
            detail: `${inWords(allowed)} pairs are allowed and each is measured. ${inWords(refused)} pairs are refused, and a test holds each of them below AA. The Color page names the brand pairs among them.`,
          },
          {
            term: "Status",
            detail:
              "A status never leans on color alone. It carries a mark and words too.",
          },
          {
            term: "Held by",
            detail:
              "`tests/contrast.test.ts` in the package computes every ratio from the token codes, never from a typed number.",
          },
        ],
      },
    ],
  },
  {
    id: "focus",
    title: "Focus",
    text: "One outline, drawn the same on every part, so a person on the keyboard always sees where they are.",
    figure: {
      caption:
        "The outline on a field and on a button, as the keyboard draws it",
      content: <FocusFigure />,
      isPicture: true,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "The line",
            detail: `${inWords(strong)} pixels, in the role \`focus\`, set apart from the part by the offset \`outline-offset-focus\`.`,
          },
          {
            term: "On a fixed field",
            detail:
              "A field that stays dark or light in every theme takes `focus-on-dark` or `focus-on-light`, so the outline can be seen on it.",
          },
          {
            term: "Inside a row",
            detail:
              "Where a neighbor would hide the outline, in a row, a cell or a day, it is drawn inside, with `outline-offset-focus-in-2` or its larger steps.",
          },
          {
            term: "While it waits",
            detail:
              "A button that waits keeps the focus, so a person who pressed it isn't dropped from the page.",
          },
          {
            term: "Held by",
            detail:
              "The same test holds the outline to three to one on the ground and on each fixed field, in both themes. The pages of the guidelines open with a link that skips to the content.",
          },
        ],
      },
    ],
  },
  {
    id: "touch",
    title: "Touch targets",
    text: `A control that stands alone takes a target of ${buttonMeasures.touch} pixels on a touch screen, whatever its look. A row of a menu or a list grows to the same height, and a field keeps its own.`,
    figure: {
      caption: "A small button and the target a touch screen gives it",
      content: <FigureForTouch />,
      isPicture: true,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "The target",
            detail: `${buttonMeasures.touch} pixels each way, on a coarse pointer only, as a box nobody sees, centered on the part. The look doesn't change.`,
          },
          {
            term: "Where the number lives",
            detail:
              "In the measures of the part, such as `touch` in `button-measures.ts`, so a page and a test read the same number.",
          },
          {
            term: "Held by",
            detail:
              "Each part's test reads its classes against the measure. The checks of the pages measure the targets in Chrome at the width of a phone.",
          },
        ],
      },
    ],
  },
  {
    id: "motion",
    title: "Motion",
    text: "A change takes one short duration, and gives way to a person who asked for less. Only the parts that say a wait is on, the Spinner, the Skeleton and an unknown Progress, move until the wait ends.",
    figure: {
      caption: "A switch turned on, with motion and with less of it",
      content: <MotionFigure />,
      isPicture: true,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "One duration",
            detail: `A change of color, and a panel or a surface that opens, takes ${String(motion)} milliseconds, from \`duration-motion\`. A drawer takes the longer \`duration-slide\`, for the length it travels.`,
          },
          {
            term: "Reduced motion",
            detail:
              "A panel or a surface only appears, with `motion-reduce:transition-none`. A Motion icon shows its last frame and never plays. An unknown Progress stops its slide. The Skeleton stands still, and the Spinner only pulses.",
          },
          {
            term: "Held by",
            detail: "The tests of the parts that move read these classes.",
          },
        ],
      },
    ],
  },
  {
    id: "forced-colors",
    title: "Forced colors",
    text: "The browser paints every background in the ground of the system, so a state drawn by a fill needs a color of the system.",
    figure: {
      caption: "The states the parts draw by a fill",
      content: <FigureForSystemColors />,
      isPicture: true,
    },
    blocks: [
      {
        kind: "rows",
        rows: [
          {
            term: "In the stylesheet",
            detail:
              "The stylesheet of the components gives each such state a color of the system, inside `@media (forced-colors: active)`.",
          },
          {
            term: "Held by",
            detail:
              "`tests/forced-colors.test.ts` holds that each state the parts draw by a fill is in that block, and a check of the pages looks at the result in Chrome.",
          },
        ],
      },
    ],
  },
];
