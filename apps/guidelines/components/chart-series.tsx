"use client";

import {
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
} from "@pcx-agency/design-system/components/chart";

import {
  chartSeries,
  chartWeeks,
  hourTicks,
  seriesConfig,
  seriesLinesConfig,
  seriesWords,
  weeksNamed,
} from "./chart-data";
import type { SeriesEntry } from "./chart-data";
import { useEveryWeek } from "./chart-hours";
import { Row } from "./row";
import { Section } from "./section";

const room = "aspect-auto h-72";
const firstSize = { width: 864, height: 288 };
const domain: [number, number] = [0, hourTicks.at(-1) ?? 0];

const drawings = { bars: BarChart, lines: LineChart } as const;
const configs = { bars: seriesConfig, lines: seriesLinesConfig } as const;

// The two kinds of work of each week, as bars side by side or as two lines, with the legend
// that names them over the drawing. A wide box names every week under the drawing, and a
// narrow one every third week, so two names never touch on a phone.
const SeriesChart = function SeriesChart({
  kind,
}: {
  kind: SeriesEntry["key"];
}) {
  const Drawing = drawings[kind];
  const Mark = kind === "bars" ? Bar : Line;
  const { ref, hasEveryWeek } = useEveryWeek(firstSize.width);
  return (
    <ChartContainer
      ref={ref}
      config={configs[kind]}
      label={seriesWords.label}
      summary={seriesWords.summary}
      className={room}
      firstSize={firstSize}>
      <Drawing data={[...chartWeeks]}>
        <CartesianGrid />
        <XAxis
          dataKey="week"
          ticks={hasEveryWeek ? undefined : weeksNamed}
          interval="preserveStartEnd"
        />
        <YAxis ticks={hourTicks} domain={domain} />
        <ChartHint />
        <ChartLegend />
        <Mark dataKey="design" />
        <Mark dataKey="build" />
      </Drawing>
    </ChartContainer>
  );
};

// Two series in one chart: as bars, and as two lines that differ by their dash. Each row is the
// chart across the full width, with its name, its words and its code under it.
export const ChartSeries = function ChartSeries() {
  return (
    <Section
      id="series"
      title="Series"
      text="A chart can hold more than one series. The legend names each one, and two lines differ by their dash as well as their color.">
      <ul className="dash-between">
        {chartSeries.map((entry) => (
          <Row
            key={entry.key}
            width="full"
            name={entry.name}
            description={entry.description}
            code={entry.code}>
            <SeriesChart kind={entry.key} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
