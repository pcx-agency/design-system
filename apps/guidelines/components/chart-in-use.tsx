"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ChartContainer,
  ChartHint,
  ChartLegend,
  XAxis,
  YAxis,
} from "@pcx.agency/design-system/components/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx.agency/design-system/components/table";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";
import { useState } from "react";

import {
  eightWeeks,
  hourTicks,
  hoursRanges,
  hoursScreen,
  rangeNumbers,
  seriesConfig,
  seriesWords,
  weeksNamed,
} from "./chart-data";
import type { HoursRange } from "./chart-data";
import { useEveryWeek } from "./chart-hours";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

const firstSize = { width: 864, height: 320 };

// The mark of a kind of work beside its number: the square of its series in the legend.
const marks = {
  build: "bg-electric-blue-ink",
  design: "bg-digital-pink-ink",
} as const;

type PropsForNumber = {
  label: string;
  value: string | number;
  mark?: keyof typeof marks;
};

// One number over the chart: its label in the label style, with the square of its series where
// it counts one kind of work, and the number in big, thick type under it.
const HoursNumber = function HoursNumber({
  label,
  value,
  mark,
}: PropsForNumber) {
  return (
    <div className="grid content-start gap-2">
      <dt className="flex items-center gap-2 label">
        {mark === undefined ? null : (
          <span
            aria-hidden="true"
            className={`size-2 shrink-0 ${marks[mark]}`}
          />
        )}
        {label}
      </dt>
      <dd className="text-title numeral text-ink">{value}</dd>
    </div>
  );
};

// The hours the team logged on the first project of the story, as a screen of the sample tool
// a team opens every week: four numbers, the two kinds of work stacked in one bar for each
// week, and the same numbers in a table, so the drawing is never the only place they are. The
// group at the end of the head sets the range, and the numbers, the chart and the table follow
// it. The range set last is read out beside the screen.
export const ChartInUse = function ChartInUse() {
  const [range, setRange] = useState<HoursRange>(eightWeeks);
  const [last, setLast] = useState<string>(readoutWords.none);
  const numbers = rangeNumbers(range);
  const weeks = [...range.weeks];
  const { ref, hasEveryWeek } = useEveryWeek(firstSize.width);
  const namesAll = hasEveryWeek || weeks.length <= 4;

  // One range is always set: a press on the one that is on keeps it.
  const change = function change(next: string[]) {
    const chosen = hoursRanges.find((entry) => entry.key === next[0]);
    if (chosen !== undefined) {
      setRange(chosen);
      setLast(chosen.readout);
    }
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The hours of a project, week by week, with the range a team sets. The same numbers stand in a table under the chart, so the drawing is never the only place they are."
      head={
        <Readout label={hoursScreen.readout} className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead title={hoursScreen.title} text={range.text}>
        <ToggleGroup
          value={[range.key]}
          onValueChange={change}
          aria-label={hoursScreen.group}>
          {hoursRanges.map((entry) => (
            <ToggleGroupItem key={entry.key} value={entry.key}>
              {entry.button}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </ScreenHead>
      <dl
        className="grid grid-cols-4 gap-x-8 gap-y-6 dash-top pt-6 max-narrow:grid-cols-2"
        aria-live="polite">
        <HoursNumber label={hoursScreen.inAll} value={numbers.hours} />
        <HoursNumber
          label={seriesConfig.build.label}
          value={numbers.build}
          mark="build"
        />
        <HoursNumber
          label={seriesConfig.design.label}
          value={numbers.design}
          mark="design"
        />
        <HoursNumber label={hoursScreen.busiest} value={numbers.busiest} />
      </dl>
      <ChartContainer
        ref={ref}
        config={seriesConfig}
        label={seriesWords.label}
        summary={range.summary}
        className="mt-10 aspect-auto h-80 max-phone:h-64"
        firstSize={firstSize}>
        <BarChart data={weeks}>
          <CartesianGrid />
          <XAxis
            dataKey="week"
            ticks={namesAll ? undefined : weeksNamed}
            interval="preserveStartEnd"
          />
          <YAxis ticks={hourTicks} domain={[0, hourTicks.at(-1) ?? 0]} />
          <ChartHint />
          <ChartLegend />
          <Bar dataKey="build" stackId="hours" />
          <Bar dataKey="design" stackId="hours" />
        </BarChart>
      </ChartContainer>
      <Table wrapperClassName="mt-10">
        <TableCaption className="sr-only">{hoursScreen.caption}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHeading>{hoursScreen.week}</TableHeading>
            <TableHeading isNumber>{seriesConfig.build.label}</TableHeading>
            <TableHeading isNumber>{seriesConfig.design.label}</TableHeading>
            <TableHeading isNumber>{hoursScreen.sum}</TableHeading>
          </TableRow>
        </TableHeader>
        <TableBody>
          {weeks.map((entry) => (
            <TableRow key={entry.week}>
              <TableHeading scope="row">{entry.week}</TableHeading>
              <TableCell isNumber>{entry.build}</TableCell>
              <TableCell isNumber>{entry.design}</TableCell>
              <TableCell isNumber>{entry.hours}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>{hoursScreen.inAll}</TableCell>
            <TableCell isNumber>{numbers.build}</TableCell>
            <TableCell isNumber>{numbers.design}</TableCell>
            <TableCell isNumber>{numbers.hours}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Section>
  );
};
