"use client";

import { Calendar } from "@pcx.agency/design-system/components/calendar";
import { useState } from "react";

import { storyToday, studioDue } from "./calendar-data";

// The calendar of the figure: the month of the plan, today on its Monday, and the due day of the
// first project chosen. It is live, so a person can choose another day and move the months.
export const CalendarFigure = function CalendarFigure() {
  const [chosen, setChosen] = useState<Date | undefined>(studioDue);
  return (
    <Calendar
      mode="single"
      selected={chosen}
      onSelect={setChosen}
      defaultMonth={studioDue}
      today={storyToday}
      className="p-8 max-phone:p-3"
    />
  );
};
