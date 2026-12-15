"use client";

import { Calendar } from "@pcx.agency/design-system/components/calendar";
import type { CalendarRange } from "@pcx.agency/design-system/components/calendar";
import { useState } from "react";
import type { ReactNode } from "react";

import {
  calendarModes,
  dayInWords,
  daysInWords,
  designWeeks,
  rangeInWords,
  reviewDays,
  storyToday,
  studioDue,
} from "./calendar-data";
import type { CalendarMode } from "./calendar-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

type PropsForModeRow = {
  mode: CalendarMode;
  value: string;
  children: ReactNode;
};

// One mode: the calendar in the middle of its column, and under its words a read-out of what is
// chosen, which changes as a person presses the days.
const ModeRow = function ModeRow({ mode, value, children }: PropsForModeRow) {
  return (
    <Row
      width="panel"
      name={mode.name}
      description={mode.description}
      code={mode.code}
      belowDescription={
        <Readout label={mode.readout} className="mt-6">
          {value === "" ? readoutWords.none : value}
        </Readout>
      }>
      {children}
    </Row>
  );
};

const [single, multiple, range] = calendarModes;

// The three modes of a calendar, each live on the month of the plan, with today on its Monday.
export const CalendarModes = function CalendarModes() {
  const [day, setDay] = useState<Date | undefined>(studioDue);
  const [days, setDays] = useState<Date[] | undefined>(reviewDays);
  const [weeks, setWeeks] = useState<CalendarRange | undefined>(designWeeks);
  return (
    <Section
      id="modes"
      title="Modes"
      text="A calendar chooses one day, several days or a range of days. The mode says which, and the read-out beside each says what is chosen.">
      <ul className="dash-between">
        {single ? (
          <ModeRow mode={single} value={day ? dayInWords(day) : ""}>
            <Calendar
              mode="single"
              selected={day}
              onSelect={setDay}
              defaultMonth={studioDue}
              today={storyToday}
            />
          </ModeRow>
        ) : null}
        {multiple ? (
          <ModeRow mode={multiple} value={daysInWords(days ?? [])}>
            <Calendar
              mode="multiple"
              selected={days}
              onSelect={setDays}
              defaultMonth={studioDue}
              today={storyToday}
            />
          </ModeRow>
        ) : null}
        {range ? (
          <ModeRow mode={range} value={rangeInWords(weeks)}>
            <Calendar
              mode="range"
              resetOnSelect
              selected={weeks}
              onSelect={setWeeks}
              defaultMonth={studioDue}
              today={storyToday}
            />
          </ModeRow>
        ) : null}
      </ul>
    </Section>
  );
};
