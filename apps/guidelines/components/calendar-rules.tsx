import { calendarMeasures as measures } from "@pcx-agency/design-system/measures/calendar";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The version of the package the calendar is drawn with, which the tests of the part pin.
const packageVersion = "10.0.2";

// The measures come from the data beside the parts, so a size is never typed twice. Only rules
// the calendar and the date picker already follow. The owner sets the rules.
export const CalendarRules = function CalendarRules() {
  const { day, tile, between, week, width, today, wash } = measures;
  const rules = [
    `The calendar is drawn by the package react-day-picker ${packageVersion}, inside the part. Its own style sheet is never loaded, so the look is the classes of the design system alone.`,
    `A day is a real button, drawn as a tile of ${tile} pixels, with ${between} pixels between two days, so two chosen days never touch. It takes a press in ${day} pixels, and seven days with the room around them make ${width} pixels, which fits a phone.`,
    `Today is a line of ${today.line} pixels under its number, never a fill. A chosen day is filled in Electric Blue, and the days between the ends of a range share a wash of the ink at ${wash} percent, as one bar in each week. A bar that ends at the edge of its week ends in the corner of a control.`,
    "Nothing is said by color alone: a screen reader hears each day with its full date, and with the words today and selected where they hold.",
    "The left and right arrow keys move a day, and the up and down arrow keys a week. With Shift, the left and right arrows move a month, and the up and down arrows a year.",
    "Page Up and Page Down move a month, and a year with Shift. Home and End go to the start and the end of the week, and Enter or Space chooses the day.",
    "The two buttons at the end of the caption change the month, and a screen reader hears the new one. At the first or the last month the button is disabled, and it keeps the focus.",
    `The caption is the name of the month, never a list of months and years: two lists and the two buttons don't fit in a week of ${day * week} pixels. A person moves one month at a time, or a year with Shift and Page Down.`,
    "Choosing a day closes the Date picker and returns the focus to its button, and a range closes once its second end is chosen. From the tablet width a range shows two months side by side.",
    "The date on the button is written by the browser, in the language of the calendar. A form sends it to the server as a year, a month and a day, never as a moment in time.",
    "Every example fixes today and the month it opens on, so the server and the browser draw the same days on every load.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the calendar already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
