"use client";

import { Calendar } from "@pcx-agency/design-system/components/calendar";
import { useState } from "react";

import {
  calendarLimits,
  daysClosed,
  firstMonth,
  lastMonth,
  storyToday,
} from "./calendar-data";
import { Row } from "./row";
import { Section } from "./section";

const [days, months] = calendarLimits;

// What a calendar keeps out of reach: days that can't be chosen, and a first and a last month.
// Both are live on the month of the plan, so a person can press a closed day and see it refuse.
export const CalendarLimits = function CalendarLimits() {
  const [due, setDue] = useState<Date | undefined>();
  const [review, setReview] = useState<Date | undefined>();
  return (
    <Section
      id="limits"
      title="Limits"
      text="A calendar can keep days out of reach and stop at a first and a last month, so a person only picks a day that works.">
      <ul className="dash-between">
        {days ? (
          <Row
            width="panel"
            name={days.name}
            description={days.description}
            code={days.code}>
            <Calendar
              mode="single"
              selected={due}
              onSelect={setDue}
              disabled={daysClosed}
              defaultMonth={storyToday}
              today={storyToday}
            />
          </Row>
        ) : null}
        {months ? (
          <Row
            width="panel"
            name={months.name}
            description={months.description}
            code={months.code}>
            <Calendar
              mode="single"
              selected={review}
              onSelect={setReview}
              startMonth={firstMonth}
              endMonth={lastMonth}
              defaultMonth={firstMonth}
              today={storyToday}
            />
          </Row>
        ) : null}
      </ul>
    </Section>
  );
};
