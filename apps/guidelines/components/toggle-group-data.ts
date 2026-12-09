// What the Toggle group page says about the group. The classes themselves live with the part,
// in the design system. The colors are the ones every part takes, and the numbers are read from
// the measures of the group, so they are never typed twice.

import type { ToggleGroupProps } from "@pcx-agency/design-system/components/toggle-group";
import { toggleGroupMeasures as measures } from "@pcx-agency/design-system/measures/toggle-group";

import { partColors } from "./part-colors";

export const toggleGroupColors = partColors;

// A group of the sample tool, as a look shows it: its label, its color, which way it stands,
// its items and the one that is on.
export type ToggleGroupMoment = {
  key: string;
  label: string;
  color: NonNullable<ToggleGroupProps["color"]>;
  orientation: "horizontal" | "vertical";
  items: readonly { value: string; name: string }[];
  on: string;
};

export type ToggleGroupLook = {
  key: NonNullable<ToggleGroupProps["variant"]>;
  name: string;
  description: string;
  moments: readonly ToggleGroupMoment[];
};

// The range, the view and the phase of a project in the sample tool. The range and the view
// stand in a row above the work. The phase stands in a column, as the steps of a project
// follow one another.
const range = {
  key: "range",
  label: "Range",
  orientation: "horizontal",
  items: [
    { value: "day", name: "Day" },
    { value: "week", name: "Week" },
    { value: "month", name: "Month" },
  ],
  on: "week",
} as const;

const view = {
  key: "view",
  label: "View",
  orientation: "horizontal",
  items: [
    { value: "list", name: "List" },
    { value: "board", name: "Board" },
    { value: "calendar", name: "Calendar" },
  ],
  on: "board",
} as const;

const phase = {
  key: "phase",
  label: "Phase",
  orientation: "vertical",
  items: [
    { value: "brief", name: "Brief" },
    { value: "design", name: "Design" },
    { value: "build", name: "Build" },
  ],
  on: "design",
} as const;

// Each look in the ink of the theme and in two brand colors, so the color of its line, its
// letters and its fill shows on and off.
export const toggleGroupLooks: readonly ToggleGroupLook[] = [
  {
    key: "pill",
    name: "Pill",
    description:
      "Pills inside one rounded line in its own color, in the shape of the switch of the website. The letters stay quiet until the pointer reaches them.",
    moments: [
      { ...range, color: "ink" },
      { ...view, color: "electric-blue" },
      { ...phase, color: "deep-tech-purple" },
    ],
  },
  {
    key: "outline",
    name: "Outline",
    description:
      "Joined items inside one line in its own color, with a hairline between them. The letters take that color too, as in the outline button.",
    moments: [
      { ...range, color: "ink" },
      { ...view, color: "digital-pink" },
      { ...phase, color: "electric-blue" },
    ],
  },
];

// How much shorter a pill item is than its group.
export const insidePill = measures.height - measures.pill;
