// What the Chart page says about the chart. The classes themselves live with the part, in the
// design system. The numbers are the hours the team of the story logged on its first project in
// the eight weeks before it is due, each week named by its first day. Each is even, and the
// two kinds of work add up to the hours of their week.

import type { ChartConfig } from "@pcx.agency/design-system/components/chart";

import { partColors } from "./part-colors";
import { storyProjects } from "./project-story";

const { studio } = storyProjects;

// The colors of the chart: the colors of every part, with what a series draws in each.
export const chartColors = partColors.map((entry) => ({
  ...entry,
  note: `The bars of a series draw in ${entry.nameInFull}.`,
}));

export const chartWeeks = [
  { week: "April 20", hours: 24, design: 18, build: 6 },
  { week: "April 27", hours: 32, design: 20, build: 12 },
  { week: "May 4", hours: 40, design: 16, build: 24 },
  { week: "May 11", hours: 46, design: 14, build: 32 },
  { week: "May 18", hours: 52, design: 12, build: 40 },
  { week: "May 25", hours: 48, design: 8, build: 40 },
  { week: "June 1", hours: 56, design: 6, build: 50 },
  { week: "June 8", hours: 38, design: 4, build: 34 },
] as const;

// One series: the hours of each week.
export const hoursConfig = {
  hours: { label: "Hours", color: "electric-blue" },
} satisfies ChartConfig;

// Two series: the hours of design and the hours of building, each in a color of its own.
export const seriesConfig = {
  design: { label: "Design", color: "digital-pink" },
  build: { label: "Build", color: "electric-blue" },
} satisfies ChartConfig;

// The same two, as lines: the second is dashed, so the two differ by more than their color.
export const seriesLinesConfig = {
  design: { label: "Design", color: "digital-pink" },
  build: { label: "Build", color: "electric-blue", isDashed: true },
} satisfies ChartConfig;

// The words a screen reader hears for the hours of the project.
export const hoursWords = {
  label: `Hours logged each week on ${studio.name}`,
  summary: `The hours rise from 24 in the first week to 56 in the seventh, and fall to 38 in the week ${studio.name} is due.`,
};

// The words a screen reader hears for the two kinds of work.
export const seriesWords = {
  label: `Hours of design and of building each week on ${studio.name}`,
  summary:
    "Design takes most of the first two weeks, and building takes over from the third week to the end.",
};

export type ChartKind = {
  key: "bars" | "line" | "area";
  name: string;
  code: string;
  description: string;
};

export const chartKinds: readonly ChartKind[] = [
  {
    key: "bars",
    name: "Bars",
    code: '<Bar dataKey="hours" />',
    description:
      "Flat fields with square corners, one for each week. Bars suit numbers that are read and compared one by one.",
  },
  {
    key: "line",
    name: "Line",
    code: '<Line dataKey="hours" />',
    description:
      "A line through the points of the weeks, each point a ring. A line suits a number that rises and falls over time.",
  },
  {
    key: "area",
    name: "Area",
    code: '<Area dataKey="hours" />',
    description:
      "The line with a wash of its color under it. An area suits an amount whose size matters, such as the hours of each week.",
  },
];

export type SeriesEntry = {
  key: "bars" | "lines";
  name: string;
  code: string;
  description: string;
};

export const chartSeries: readonly SeriesEntry[] = [
  {
    key: "bars",
    name: "Two series",
    code: "<ChartLegend />",
    description:
      "Each series names its color in the config, and the legend names each one beside a square of that color. The hint lists both values of a week.",
  },
  {
    key: "lines",
    name: "Dashed line",
    code: "isDashed: true",
    description:
      "The second line is drawn in dashes, so two lines never differ by color alone. Its square in the legend is open, the way its line is broken.",
  },
];

// The two ranges of the example in use: all eight weeks before the project is due, or the
// last four of them. Each names its weeks, and the words of its button and of the read-out.
// Each has its own summary for a screen reader, true of the weeks it shows.
export type HoursRange = {
  key: "eight" | "four";
  button: string;
  readout: string;
  text: string;
  summary: string;
  weeks: readonly (typeof chartWeeks)[number][];
};

export const eightWeeks: HoursRange = {
  key: "eight",
  button: "Eight weeks",
  readout: "All eight weeks",
  text: `The hours logged on ${studio.name} in the eight weeks before it is due.`,
  summary: seriesWords.summary,
  weeks: chartWeeks,
};

export const fourWeeks: HoursRange = {
  key: "four",
  button: "Four weeks",
  readout: "The last four weeks",
  text: `The hours logged on ${studio.name} in the four weeks before it is due.`,
  summary:
    "Building takes most of every week, and design falls from 12 hours to 4.",
  weeks: chartWeeks.slice(-4),
};

export const hoursRanges: readonly HoursRange[] = [eightWeeks, fourWeeks];

// The screen of the example in use, and the labels of its numbers and its table.
export const hoursScreen = {
  title: "Logged hours",
  group: "Weeks shown",
  readout: "Last range set",
  caption: `Hours logged each week on ${studio.name}, by kind of work`,
  week: "Week",
  sum: "Hours",
  inAll: "In all",
  busiest: "Busiest week",
};

// The numbers over the chart of a range: the hours in all, the hours of each kind of work,
// and the week with the most hours. Every sum of the two ranges is even.
export const rangeNumbers = function rangeNumbers(range: HoursRange) {
  const sumOf = function sumOf(key: "hours" | "design" | "build") {
    return range.weeks.reduce((sum, entry) => sum + entry[key], 0);
  };
  const busiest = range.weeks.reduce((most, entry) =>
    entry.hours > most.hours ? entry : most,
  );
  return {
    hours: sumOf("hours"),
    build: sumOf("build"),
    design: sumOf("design"),
    busiest: busiest.week,
  };
};

// The ticks up the start of every chart of hours: even steps, so no odd number stands there.
export const hourTicks = [0, 20, 40, 60];

// The weeks named under a narrow chart: every third week from the first, so the names stand
// evenly with room between them, none stands at the end of a line, where it would be cut, and
// every narrow chart names the same weeks.
export const weeksNamed = chartWeeks
  .filter((_, index) => index % 3 === 0)
  .map((entry) => entry.week);
