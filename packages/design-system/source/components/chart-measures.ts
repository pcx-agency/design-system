// What the Chart measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes and its props, and a test holds the two together, so a number here that the
// component no longer draws fails `pnpm test`. Sizes are in pixels and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const chartMeasures = {
  // The unit of space, which the classes of the chart count in.
  unit: layout.unit,
  // The box is sixteen by nine, unless a class from outside gives it another ratio.
  ratio: { width: 16, height: 9 },
  // The size the server gives the box, before the browser measures it.
  first: { width: 640, height: 360 },
  // A line, and the line of an area.
  line: 2,
  // A point: a ring this wide, in the line.
  point: 12,
  // A dashed series: a dash this long, then as much room.
  dash: 6,
  // The grid: dashes this long, then as much room, the dash of the page.
  grid: 3,
  // The square of a series in the legend and in the hint.
  mark: 8,
  // The wash under the line of an area.
  wash: strengths.quiet.percent,
  // The room around the drawing, so a point at an edge stands whole.
  margin: 8,
  // The column of the axis up the start.
  axis: 40,
  // The room between a tick and the drawing.
  tick: 8,
  // The room under the legend, over the drawing.
  legend: 16,
  // The narrowest the hint gets.
  hint: 160,
  // A series against the ground it stands on, at least.
  contrast: 3,
  // The count of exported parts.
  parts: 12,
} as const;
