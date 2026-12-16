"use client";

import { Calendar } from "@pcx.agency/design-system/components/calendar";
import type { CalendarProps } from "@pcx.agency/design-system/components/calendar";

import {
  calendarStates,
  planDay,
  storyToday,
  studioDue,
  weekend,
} from "./calendar-data";
import type { CalendarState } from "./calendar-data";
import { StatesSection } from "./states-section";

// The week of the states: the second row of the month, the week the first project is due. The
// caption, the buttons and the other weeks are hidden, so each row is one week under its heads.
const oneWeek = {
  month_caption: "hidden",
  weeks: "[&>tr:not(:nth-child(2))]:hidden",
};

// A day of that week held in a state, for a picture of it: the wash under the pointer, and the
// focus outline inside the day. They are the classes the part gives the button of a day.
const dayHeld = planDay("June", 10);
const held: Partial<Record<CalendarState["key"], string>> = {
  hover: "[&>button]:bg-ink/quiet",
  focus:
    "[&>button]:outline-(length:--line-strong) [&>button]:outline-offset-focus-in-2 [&>button]:outline-focus",
};

// Today stands out of the week, except in its own row, so no other row shows its line.
const awayFromWeek = planDay("June", 2);

// What each state gives the calendar of its row.
const stateProps = function stateProps(state: CalendarState): CalendarProps {
  const look = held[state.key];
  return {
    mode: "single",
    defaultMonth: studioDue,
    today: state.key === "today" ? storyToday : awayFromWeek,
    selected: state.key === "chosen" ? studioDue : undefined,
    disabled: state.key === "disabled" ? weekend : undefined,
    modifiers: look ? { held: dayHeld } : undefined,
    modifiersClassNames: look ? { held: look } : undefined,
  };
};

// The states of a day, each in the week the first project is due. The first row is live, so a
// person can try the days there. The others are pictures of a day held in its state.
export const CalendarStates = function CalendarStates() {
  return (
    <StatesSection
      text="What a day shows as a person uses it. The first week is live, so try the days there."
      width="field"
      states={calendarStates}
      live="rest">
      {(state) => (
        <Calendar
          {...stateProps(state)}
          hideNavigation
          classNames={oneWeek}
          className="p-0"
        />
      )}
    </StatesSection>
  );
};
