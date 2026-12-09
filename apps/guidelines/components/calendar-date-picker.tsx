"use client";

import type { CalendarRange } from "@pcx-agency/design-system/components/calendar";
import {
  DatePicker,
  DateRangePicker,
} from "@pcx-agency/design-system/components/date-picker";
import { Field } from "@pcx-agency/design-system/components/field";
import { useState } from "react";

import {
  daysClosed,
  dateInWords,
  designWeeks,
  pickerWords,
  rangeInWords,
  storyToday,
  studioDue,
} from "./calendar-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

const { single, range } = pickerWords;

// The calendar in a Pop-up under a button, for one day and for a range, each in a Field whose
// label names its button. A read-out under the words of each says what the picker holds.
export const CalendarDatePicker = function CalendarDatePicker() {
  const [due, setDue] = useState<Date | undefined>(studioDue);
  const [weeks, setWeeks] = useState<CalendarRange | undefined>(designWeeks);
  return (
    <Section
      id="date-picker"
      title="Date picker"
      text="The calendar in a Pop-up under a button, for a form. Choosing a day closes it, and the focus returns to the button.">
      <ul className="dash-between">
        <Row
          width="field"
          name={single.name}
          description={single.description}
          code={single.code}
          belowDescription={
            <Readout label={single.label} className="mt-6">
              {due ? dateInWords(due) : readoutWords.none}
            </Readout>
          }>
          <Field label={single.label} className="w-full">
            <DatePicker
              value={due ?? null}
              onValueChange={setDue}
              disabled={daysClosed}
              today={storyToday}
              className="w-full"
            />
          </Field>
        </Row>
        <Row
          width="field"
          name={range.name}
          description={range.description}
          code={range.code}
          belowDescription={
            <Readout label={range.label} className="mt-6">
              {weeks?.from ? rangeInWords(weeks) : readoutWords.none}
            </Readout>
          }>
          <Field label={range.label} className="w-full">
            <DateRangePicker
              value={weeks ?? null}
              onValueChange={setWeeks}
              disabled={daysClosed}
              today={storyToday}
              className="w-full"
            />
          </Field>
        </Row>
      </ul>
    </Section>
  );
};
