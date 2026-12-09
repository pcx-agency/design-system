// What the Calendar page says about the calendar and the date picker. The classes live with the
// parts, and every number comes from their measures. The words are the words of the example
// project, and every day is a day of its plan.
//
// Every example pins its month and its today to the days below, so the page draws the same days
// on every load, on the server and in the browser. A day is made where it is drawn, from its
// year, its month and its day, so a time zone never moves it to the day before.

import type {
  CalendarMatcher,
  CalendarRange,
} from "@pcx-agency/design-system/components/calendar";
import { calendarMeasures } from "@pcx-agency/design-system/measures/calendar";

import { storyProjects, typeName } from "./project-story";

const { studio, coffee } = storyProjects;

// The year of the plan. The story names its due days without one.
const planYear = 2026;

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

// A day of the plan, from the name of its month and its day.
export const planDay = function planDay(
  month: (typeof months)[number],
  day: number,
): Date {
  return new Date(planYear, months.indexOf(month), day);
};

// The due day of a project of the story, such as "June 12", as a day of the plan.
export const dueDayOf = function dueDayOf(due: string): Date {
  const [month = "", day = ""] = due.split(" ");
  return new Date(
    planYear,
    months.indexOf(month as (typeof months)[number]),
    Number(day),
  );
};

// Today in the story: the Monday of the week the first project is due.
export const storyToday = planDay("June", 8);

// The day the first project of the story goes live.
export const studioDue = dueDayOf(studio.due);

// The days the client of the second project reviews new pages, before it is due in July. Every
// day the page names is an even one.
export const reviewDays = [
  planDay("June", 10),
  planDay("June", 18),
  planDay("June", 24),
];

// The weeks of design of the second project, from a Tuesday to the Friday of the next week.
export const designWeeks: CalendarRange = {
  from: planDay("June", 16),
  to: planDay("June", 26),
};

// The first and the last month of the plan: the month of the first due day, and the month of
// the last.
export const firstMonth = planDay("June", 1);
export const lastMonth = dueDayOf(storyProjects.city.due);

// The days the studio is closed: Sunday and Saturday.
export const weekend: CalendarMatcher = { dayOfWeek: [0, 6] };

// The days a due day can't move to: the days before today, and the weekends.
export const daysClosed: CalendarMatcher[] = [{ before: storyToday }, weekend];

// A day of the plan in words, such as "June 12", for a read-out.
export const dayInWords = function dayInWords(day: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
  }).format(day);
};

// A day with its year, such as "June 12, 2026", as the date picker writes it.
export const dateInWords = function dateInWords(day: Date): string {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(day);
};

// A list of days in words, such as "June 10, June 18 and June 24".
export const daysInWords = function daysInWords(days: readonly Date[]): string {
  const words = [...days]
    .sort((first, second) => first.getTime() - second.getTime())
    .map((day) => dayInWords(day));
  const last = words.pop();
  return words.length === 0 ? (last ?? "") : `${words.join(", ")} and ${last}`;
};

// A range in words, such as "June 16 to June 26", or its first day alone.
export const rangeInWords = function rangeInWords(
  range: CalendarRange | undefined,
): string {
  if (!range?.from) {
    return "";
  }
  return range.to
    ? `${dayInWords(range.from)} to ${dayInWords(range.to)}`
    : `${dayInWords(range.from)}, with no last day yet`;
};

export type CalendarMode = {
  key: "single" | "multiple" | "range";
  name: string;
  description: string;
  code: string;
  // The label of the read-out under the words.
  readout: string;
};

// The modes of a calendar, in the order of the page.
export const calendarModes: readonly CalendarMode[] = [
  {
    key: "single",
    name: "One day",
    description: `A press chooses a day, and a press on another day takes its place. Here it holds the day ${studio.name} goes live for its client.`,
    code: 'mode="single"',
    readout: "Chosen day",
  },
  {
    key: "multiple",
    name: "Several days",
    description: `Each press adds a day, or takes a chosen day away again. Here the team marks the three days the client of ${coffee.name} reviews new pages.`,
    code: 'mode="multiple"',
    readout: "Review days",
  },
  {
    key: "range",
    name: "A range",
    description: `The first press starts the range and the second ends it, with the days between as one bar in each week. Here it holds the weeks of design of ${coffee.name}.`,
    code: 'mode="range"',
    readout: "Design weeks",
  },
];

export type CalendarLimit = {
  key: "days" | "months";
  name: string;
  description: string;
  code: string;
};

// The limits of a calendar, in the order of the page.
export const calendarLimits: readonly CalendarLimit[] = [
  {
    key: "days",
    name: "Days that can't be chosen",
    description:
      "The weekends and the days before today are half as strong and take no press, because the studio never delivers a page on them.",
    code: "disabled",
  },
  {
    key: "months",
    name: "First and last month",
    description: `The plan runs from ${months[firstMonth.getMonth()]} to ${months[lastMonth.getMonth()]}, so the buttons for the months stop there. In the first month, the button for the month before is disabled.`,
    code: "startMonth",
  },
];

// The fields of the date pickers, with what each one holds in the story.
export const pickerWords = {
  single: {
    name: "One day",
    label: "Due day",
    description:
      "The button shows the chosen date, or its placeholder in the muted ink. The label of the field names it for a screen reader.",
    code: "DatePicker",
  },
  range: {
    name: "A range",
    label: "Design weeks",
    description:
      "The picker stays open until the second end is chosen. From the tablet width it shows two months side by side.",
    code: "DateRangePicker",
  },
} as const;

export type CalendarState = {
  key: "rest" | "hover" | "focus" | "chosen" | "today" | "disabled";
  name: string;
  description: string;
  code: string;
};

const { wash, today, focus, between } = calendarMeasures;

// The states of a day, in the order of the page. Each shows the week the first project is due.
export const calendarStates: readonly CalendarState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Every day of the week is a real button in the ink, set in the small style with tabular figures.",
    code: 'data-look="rest"',
  },
  {
    key: "hover",
    name: "Hover",
    description: `Under the pointer a day takes the wash of the ink at ${wash} percent, as a ghost button does.`,
    code: "hover:bg-ink/10",
  },
  {
    key: "focus",
    name: "Focus",
    description: `From the keyboard the focus outline stands ${focus.inside} pixels inside the day, because only ${between} pixels stand between two days.`,
    code: "outline-focus",
  },
  {
    key: "chosen",
    name: "Chosen",
    description: `A chosen day is filled in Electric Blue, with the corner of a control. Here it is the due day of ${studio.name}.`,
    code: 'data-look="chosen"',
  },
  {
    key: "today",
    name: "Today",
    description: `Today takes the semi-bold weight and a line of ${today.line} pixels in Electric Blue under its number, never a fill.`,
    code: "data-today",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "A day that can't be chosen is half as strong and takes no press. Here the studio is closed on the weekend.",
    code: "data-disabled",
  },
];

// The projects of the story, with their type and their due day, for the list in use.
export const projectDueDays = Object.values(storyProjects).map((project) => ({
  name: project.name,
  type: typeName(project.type),
  due: dueDayOf(project.due),
}));

// The words of the plan in use.
export const planWords = {
  title: "Due days",
  line: `${studio.name} goes live first. Move its due day, then save the plan for the team.`,
  save: "Save plan",
  saved: "The plan is saved for the team",
  label: `Due day of ${studio.name}`,
  readout: "Last change",
} as const;

// The words of a read-out of a move of the due day.
export const moveInWords = function moveInWords(day: Date): string {
  return `${studio.name} moves to ${dayInWords(day)}`;
};
