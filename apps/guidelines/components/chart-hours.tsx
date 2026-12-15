"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ChartContainer,
  ChartHint,
  ChartLegend,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "@pcx.agency/design-system/components/chart";
import { useEffect, useRef, useState } from "react";

import {
  chartWeeks,
  hourTicks,
  hoursConfig,
  hoursWords,
  weeksNamed,
} from "./chart-data";
import type { ChartKind } from "./chart-data";

const drawings = { bars: BarChart, line: LineChart, area: AreaChart } as const;

const series = {
  bars: <Bar dataKey="hours" />,
  line: <Line dataKey="hours" />,
  area: <Area dataKey="hours" />,
} as const;

// The narrowest box that names all eight weeks under its drawing with room between the names.
// A narrower box names every third week.
const roomForWeeks = 560;

// Whether the box is wide enough to name every week. The server reads the first size, and the
// browser measures the box and measures it again as it changes.
export const useEveryWeek = function useEveryWeek(firstWidth: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(firstWidth);
  useEffect(() => {
    const box = ref.current;
    if (box === null) {
      return undefined;
    }
    const observer = new ResizeObserver((entries) => {
      setWidth(entries[0]?.contentRect.width ?? firstWidth);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [firstWidth]);
  return { ref, hasEveryWeek: width >= roomForWeeks };
};

type HoursChartProps = {
  kind: ChartKind["key"];
  // The size of the box, as classes, where it is not 16:9.
  className?: string;
  // The size the server gives the box, close to the size it takes on a wide window.
  firstSize?: { width: number; height: number };
};

// The hours the team logged each week on the first project of the story, in one kind of
// chart, with its grid, its axes, its legend and its hint. The figure and the kinds draw the
// same numbers, so the page reads as one story. A wide box names every week under the drawing,
// and a narrow one every third week, so two names never touch.
export const HoursChart = function HoursChart({
  kind,
  className,
  firstSize = { width: 640, height: 360 },
}: HoursChartProps) {
  const Drawing = drawings[kind];
  const { ref, hasEveryWeek } = useEveryWeek(firstSize.width);
  return (
    <ChartContainer
      ref={ref}
      config={hoursConfig}
      label={hoursWords.label}
      summary={hoursWords.summary}
      className={className}
      firstSize={firstSize}>
      <Drawing data={[...chartWeeks]}>
        <CartesianGrid />
        <XAxis
          dataKey="week"
          ticks={hasEveryWeek ? undefined : weeksNamed}
          interval="preserveStartEnd"
        />
        <YAxis ticks={hourTicks} domain={[0, hourTicks.at(-1) ?? 0]} />
        <ChartHint />
        <ChartLegend />
        {series[kind]}
      </Drawing>
    </ChartContainer>
  );
};
