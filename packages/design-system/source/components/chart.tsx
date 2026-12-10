"use client";

import { createContext, useContext, useId, useMemo } from "react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import {
  Area as AreaPrimitive,
  AreaChart as AreaChartPrimitive,
  Bar as BarPrimitive,
  BarChart as BarChartPrimitive,
  CartesianGrid as PrimitiveGrid,
  Legend as PrimitiveLegend,
  Line as LinePrimitive,
  LineChart as LineChartPrimitive,
  ResponsiveContainer,
  Tooltip as TooltipPrimitive,
  XAxis as XAxisPrimitive,
  YAxis as YAxisPrimitive,
} from "recharts";
import type { TooltipContentProps } from "recharts";

import { classNames } from "../class-names.ts";
import { strengths } from "../strengths.ts";

import { layerClasses } from "./layer.ts";

// A chart on Recharts 3.8, the one file that names the package. A page takes every piece from
// here, so a change of package stays in this file. Recharts draws its own elements, which
// carry no `data-slot` of ours: each piece here passes one on, and Recharts writes it where it
// keeps data attributes.

// The seven colors of the parts, each as the role a series draws with: the ink of the color,
// which reaches three to one as a mark on the ground in both themes. The fill of Innovation
// Yellow is lost on the light ground, so the yellow draws with its ink there, a dark step of
// its scale. The two inks that stay the same in every theme stand on a field of their own, as
// they do in every part: the dark ink on the light field, the light ink on the dark one.
const colorRoles = {
  "deep-tech-purple": "var(--role-deep-tech-purple-ink)",
  "electric-blue": "var(--role-electric-blue-ink)",
  "digital-pink": "var(--role-digital-pink-ink)",
  "innovation-yellow": "var(--role-innovation-yellow-ink)",
  "ink": "var(--role-ink)",
  "dark-ink": "var(--role-dark-ink)",
  "light-ink": "var(--role-light-ink)",
} as const;

// What each series of a chart is, by the key of its values in the data: its name, which the
// legend and the hint show, and one of the seven colors. A dashed series draws its line in
// dashes, so two lines differ by more than their color. A key never names a color of the theme,
// such as "ink" or "line": its variable would stand in for that color inside the chart.
export type ChartConfig = Record<
  string,
  {
    label: string;
    color: keyof typeof colorRoles;
    isDashed?: boolean;
  }
>;

type ContextForChart = {
  config: ChartConfig;
  label: string;
  summaryId: string | undefined;
};

const ChartContext = createContext<ContextForChart>({
  config: {},
  label: "",
  summaryId: undefined,
});

// The color of a series, as the variable the container sets for it.
const colorOf = function colorOf(key: string): string {
  return `var(--color-${key})`;
};

// The room around the drawing, so a point at an edge stands whole.
const margin = { top: 8, right: 8, bottom: 0, left: 0 };

// The first size of the box, before the browser measures it, close to a chart in a column.
const sizeAtFirst = { width: 640, height: 360 };

export type ChartContainerProps = Omit<ComponentProps<"div">, "children"> & {
  config: ChartConfig;
  // The name of the chart, such as "Hours logged each week". It names the drawing for a
  // screen reader.
  label: string;
  // One sentence that says what the chart shows, such as where it rises, for a screen reader.
  summary?: string;
  // The size the server gives the box, before the browser measures it.
  firstSize?: { width: number; height: number };
  // One chart: a `BarChart`, a `LineChart` or an `AreaChart`.
  children: ReactNode;
};

// The box of a chart. It is as wide as its parent and sixteen by nine, and a class from
// outside gives it another ratio or a height, such as `aspect-auto h-64`. It sets one variable
// for each series of the config, `--color-<key>`, which points at the role of its color, so
// the chart follows the theme. A caller must not forget `label`, and should give `summary`.
// The numbers of a chart also stand in the page, as words or as a table: the drawing is never
// the only place they are. Recharts draws on the client: the server keeps the room only.
export const ChartContainer = function ChartContainer({
  config,
  label,
  summary,
  firstSize = sizeAtFirst,
  className,
  style,
  children,
  ...props
}: ChartContainerProps) {
  const id = useId();
  const summaryId = summary === undefined ? undefined : `${id}-summary`;
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, entry]) => [
      `--color-${key}`,
      colorRoles[entry.color],
    ]),
  );
  // One object while the config, the label and the summary stay the same, so the series and the
  // axes under the chart don't draw again when only the container does.
  const context = useMemo(
    () => ({ config, label, summaryId }),
    [config, label, summaryId],
  );
  return (
    <ChartContext value={context}>
      <div
        data-slot="chart"
        className={classNames(
          "relative aspect-video w-full min-w-0 overflow-hidden rounded-control text-small text-ink tabular-nums outline-focus has-focus-visible:outline-(length:--line-strong) has-focus-visible:outline-offset-focus [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-well [&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-none [&_.recharts-surface]:outline-hidden",
          className,
        )}
        style={{ ...colors, ...style } as CSSProperties}
        {...props}>
        {summary === undefined ? null : (
          <p id={summaryId} className="sr-only">
            {summary}
          </p>
        )}
        <ResponsiveContainer initialDimension={firstSize}>
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext>
  );
};

// The props every chart takes from its box: the name and the summary of the drawing, and the
// room around it. The drawing takes the focus, and the arrow keys walk its points.
const useDrawing = function useDrawing() {
  const { label, summaryId } = useContext(ChartContext);
  return {
    "aria-label": label,
    "aria-describedby": summaryId,
    margin,
    "accessibilityLayer": true,
  };
};

export type BarChartProps = ComponentProps<typeof BarChartPrimitive>;

// A chart of bars, inside a `ChartContainer`.
export const BarChart = function BarChart(props: BarChartProps) {
  return (
    <BarChartPrimitive
      data-slot="chart-bar-chart"
      {...useDrawing()}
      {...props}
    />
  );
};

export type LineChartProps = ComponentProps<typeof LineChartPrimitive>;

// A chart of lines, inside a `ChartContainer`.
export const LineChart = function LineChart(props: LineChartProps) {
  return (
    <LineChartPrimitive
      data-slot="chart-line-chart"
      {...useDrawing()}
      {...props}
    />
  );
};

export type AreaChartProps = ComponentProps<typeof AreaChartPrimitive>;

// A chart of areas, inside a `ChartContainer`.
export const AreaChart = function AreaChart(props: AreaChartProps) {
  return (
    <AreaChartPrimitive
      data-slot="chart-area-chart"
      {...useDrawing()}
      {...props}
    />
  );
};

// A series never animates: every series sets this after the props of the caller.
const still = { isAnimationActive: false } as const;

export type BarProps = Omit<
  ComponentProps<typeof BarPrimitive>,
  "dataKey" | "isAnimationActive"
> & {
  // The key of the values in the data, which the config names.
  dataKey: string;
};

// A series of bars: a flat field in its color, with square corners.
export const Bar = function Bar({ dataKey, ...props }: BarProps) {
  const entry = useContext(ChartContext).config[dataKey];
  return (
    <BarPrimitive
      data-slot="chart-bar"
      dataKey={dataKey}
      name={entry?.label ?? dataKey}
      fill={colorOf(dataKey)}
      radius={0}
      {...props}
      {...still}
    />
  );
};

// The look of a line, which an area takes too: 2 pixels with round ends. A dashed series is
// drawn in dashes of 6 pixels with 6 between them: each dash is 4 long, and its round ends
// add the line to it. The points are the point of the brand, a ring of 12 pixels in the line
// with the ground inside, and the point under the pointer or the keyboard is filled.
const useLine = function useLine(dataKey: string) {
  const entry = useContext(ChartContext).config[dataKey];
  const color = colorOf(dataKey);
  // A point takes the dash of its line unless it says otherwise, so its ring is drawn whole.
  const point = {
    r: 5,
    strokeWidth: 2,
    stroke: color,
    strokeDasharray: "none",
  };
  return {
    dataKey,
    name: entry?.label ?? dataKey,
    type: "linear",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeDasharray: entry?.isDashed === true ? "4 8" : undefined,
    dot: { ...point, fill: "var(--role-ground)" },
    activeDot: { ...point, fill: color },
  } as const;
};

export type LineProps = Omit<
  ComponentProps<typeof LinePrimitive>,
  "dataKey" | "isAnimationActive"
> & {
  // The key of the values in the data, which the config names.
  dataKey: string;
};

// A series drawn as a line through its points.
export const Line = function Line({ dataKey, ...props }: LineProps) {
  return (
    <LinePrimitive
      data-slot="chart-line"
      {...useLine(dataKey)}
      {...props}
      {...still}
    />
  );
};

export type AreaProps = Omit<
  ComponentProps<typeof AreaPrimitive>,
  "dataKey" | "isAnimationActive"
> & {
  // The key of the values in the data, which the config names.
  dataKey: string;
};

// A series drawn as its line, with the wash of its color under it: the color at the quiet
// strength.
export const Area = function Area({ dataKey, ...props }: AreaProps) {
  return (
    <AreaPrimitive
      data-slot="chart-area"
      {...useLine(dataKey)}
      fill={colorOf(dataKey)}
      fillOpacity={strengths.quiet.percent / 100}
      {...props}
      {...still}
    />
  );
};

export type XAxisProps = ComponentProps<typeof XAxisPrimitive>;

// The axis across the foot: its ticks only, in the muted ink, with no line and no tick marks.
// Recharts gives the ticks the color of the axis line, which is never drawn here.
export const XAxis = function XAxis(props: XAxisProps) {
  return (
    <XAxisPrimitive
      data-slot="chart-x-axis"
      axisLine={false}
      tickLine={false}
      tickMargin={8}
      stroke="var(--role-muted-ink)"
      {...props}
    />
  );
};

export type YAxisProps = ComponentProps<typeof YAxisPrimitive>;

// The axis up the start: its ticks only, as the foot has them, in a column of 40 pixels.
export const YAxis = function YAxis(props: YAxisProps) {
  return (
    <YAxisPrimitive
      data-slot="chart-y-axis"
      axisLine={false}
      tickLine={false}
      tickMargin={8}
      width={40}
      stroke="var(--role-muted-ink)"
      {...props}
    />
  );
};

export type PropsForCartesianGrid = ComponentProps<typeof PrimitiveGrid>;

// The grid: dashed hairlines in the quiet line, across only, with the dash of the page: half
// of each step of 6 pixels is drawn.
export const CartesianGrid = function CartesianGrid(
  props: PropsForCartesianGrid,
) {
  return (
    <PrimitiveGrid
      data-slot="chart-grid"
      vertical={false}
      stroke="var(--role-field-line)"
      strokeWidth={1}
      strokeDasharray="3 3"
      {...props}
    />
  );
};

type PropsForMark = { dataKey: string };

// The mark of a series in the legend and in the hint: a square of 8 pixels in its color. A
// dashed series has an open square, so it is told apart by more than its color.
const Mark = function Mark({ dataKey }: PropsForMark) {
  const isDashed = useContext(ChartContext).config[dataKey]?.isDashed === true;
  return (
    <span
      aria-hidden="true"
      className={classNames(
        "size-2 shrink-0",
        isDashed ? "border-2 border-current" : "bg-current",
      )}
      style={{ color: colorOf(dataKey) }}
    />
  );
};

// Recharts hands the content every prop of the tooltip, so the content reads only what it needs
// and its slot, and passes nothing else on to the element it draws.
type PropsForContentForHint = Partial<
  Pick<
    TooltipContentProps,
    "active" | "payload" | "label" | "formatter" | "labelFormatter"
  >
> & { "data-slot"?: string };

// What the hint holds: the place on the axis, then each series with its mark, its name, and
// its value at the end. It is a polite status, so each value the keyboard reaches is heard. It
// stands even while the hint is hidden, empty, so a screen reader knows it before it speaks.
// The formatters of the caller apply as Recharts applies them in its own content: the formatter
// of an entry comes first, a formatter gives the value or a pair of the value and the name, and
// one that gives nothing leaves the entry out. With none, the hint shows what it always shows.
const ContentForHint = function ContentForHint({
  active = false,
  payload = [],
  label,
  formatter,
  labelFormatter,
  "data-slot": slot,
}: PropsForContentForHint) {
  const { config } = useContext(ChartContext);
  const isShown = active && payload.length > 0;
  const place =
    label === undefined || labelFormatter === undefined
      ? label
      : labelFormatter(label, payload);
  return (
    <div
      data-slot={slot}
      role="status"
      aria-live="polite"
      className={
        isShown
          ? classNames(
              layerClasses.panel,
              "grid min-w-40 gap-2 px-3 py-2 text-small text-ink",
            )
          : undefined
      }>
      {isShown ? <p className="font-semi-bold">{place}</p> : null}
      {isShown ? (
        <ul className="grid gap-1">
          {payload.map((item, index) => {
            const key = String(item.dataKey);
            const format = item.formatter ?? formatter;
            const formatted = format?.(
              item.value,
              item.name,
              item,
              index,
              payload,
            );
            if (
              format !== undefined &&
              (formatted === null || formatted === undefined)
            ) {
              return null;
            }
            const shown =
              typeof item.value === "number"
                ? item.value.toLocaleString("en-US")
                : item.value;
            const pair: readonly ReactNode[] = Array.isArray(formatted)
              ? formatted
              : [
                  format === undefined ? shown : formatted,
                  config[key]?.label ?? item.name,
                ];
            const [value, name] = pair;
            return (
              <li key={key} className="flex items-center gap-2">
                <Mark dataKey={key} />
                <span>{name}</span>
                <span className="ms-auto ps-4 font-mono text-code tabular-nums">
                  {value}
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
};

export type ChartHintProps = Omit<
  ComponentProps<typeof TooltipPrimitive>,
  "content" | "isAnimationActive"
>;

// The hint of a chart: Recharts' tooltip with our content built in, so a caller never passes
// one. It shows the values of the place under the pointer, or under the keyboard: Tab brings
// the focus to the drawing, the arrow keys walk the places, Enter shows or hides the hint,
// and Escape hides it. It is the panel of the Menu, and it jumps from place to place.
export const ChartHint = function ChartHint(props: ChartHintProps) {
  return (
    <TooltipPrimitive
      cursor={{ strokeWidth: 1, stroke: "var(--role-field-line)" }}
      {...props}
      content={<ContentForHint data-slot="chart-hint" />}
      isAnimationActive={false}
    />
  );
};

// An entry of the legend, as Recharts hands it over: the key of the series and its name.
type EntryForLegend = { dataKey?: unknown; value?: string };

type PropsForContentForLegend = {
  "payload"?: readonly EntryForLegend[];
  "data-slot"?: string;
};

// What the legend holds: a row of names, each with the mark of its series before it, and 16
// pixels of room under it, over the drawing.
const ContentForLegend = function ContentForLegend({
  payload = [],
  "data-slot": slot,
}: PropsForContentForLegend) {
  const { config } = useContext(ChartContext);
  return (
    <ul
      data-slot={slot}
      className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-4 text-small text-ink">
      {payload.map((item) => {
        const key = String(item.dataKey);
        return (
          <li key={key} className="flex items-center gap-2">
            <Mark dataKey={key} />
            {config[key]?.label ?? item.value}
          </li>
        );
      })}
    </ul>
  );
};

// The legend takes no handler, such as `onClick`: an entry that takes a press would have to be
// a real button the keyboard reaches, and the entries are a plain list of names.
export type PropsForChartLegend = Omit<
  ComponentProps<typeof PrimitiveLegend>,
  "content" | `on${string}`
>;

// The legend of a chart: Recharts' legend with our content built in, so a caller never passes
// one. It stands over the drawing, at its start.
export const ChartLegend = function ChartLegend(props: PropsForChartLegend) {
  return (
    <PrimitiveLegend
      verticalAlign="top"
      align="left"
      {...props}
      content={<ContentForLegend data-slot="chart-legend" />}
    />
  );
};
