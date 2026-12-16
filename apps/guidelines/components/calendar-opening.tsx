import { calendarMeasures } from "@pcx.agency/design-system/measures/calendar";
import { datePickerMeasures } from "@pcx.agency/design-system/measures/date-picker";
import { Fragment } from "react";

import { CalendarFigure } from "./calendar-figure";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { storyProjects } from "./project-story";

const { day, width } = calendarMeasures;

const facts = [
  {
    term: "Parts",
    detail: inWords(calendarMeasures.parts + datePickerMeasures.parts),
  },
  { term: "Source", detail: "ShadCN" },
  { term: "Package", detail: "React DayPicker" },
  { term: "Day", detail: `${day}px` },
  { term: "Month", detail: `${width}px` },
  { term: "Motion", detail: `${datePickerMeasures.motion}ms` },
];

// The figure holds a live calendar: the month the first project of the story is due, with its
// due day chosen and today marked. The guides stand tight on the calendar, whose own room is
// the room around it, so a month fits the stage of a phone.
export const CalendarOpening = function CalendarOpening() {
  return (
    <Opening
      title="Calendar"
      lead={
        <Fragment>
          <Highlight>A month of days</Highlight> to choose from: one day,
          several days or a range. The Date picker holds it in a Pop-up under a
          button, for a form.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure
          caption={`The due day of ${storyProjects.studio.name}`}
          isTight>
          <CalendarFigure />
        </PartFigure>
      }
    />
  );
};
