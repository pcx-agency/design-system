"use client";

import { DateLib, DayPicker, useDayPicker } from "react-day-picker";
import type {
  ClassNames,
  DateRange,
  DayPickerProps,
  DayProps,
  Labels,
  Locale,
  Matcher,
  NavProps,
} from "react-day-picker";

import { classNames } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { Button } from "./button.tsx";
import { IconChevron } from "./icons.tsx";

// The calendar is drawn by `react-day-picker`, which is named in this file only. A page or a
// part that needs one of its types takes it from here, under our name, so a change of package
// stays in this file. Its stylesheet is never imported: the look is our classes alone.

// A range of days, from its first day to its last. While a person has chosen only the first,
// `to` is empty.
export type CalendarRange = DateRange;

// A language of the calendar: the names of its months and days, and the first day of its week.
export type CalendarLocale = Locale;

// What says which days a rule holds for: a day, a list of days, a range, the days before or
// after a day, or the days of the week by their number, Sunday first.
export type CalendarMatcher = Matcher;

// The look of a day hangs on the cell around its button, which the part draws: the cell says
// what the day is in `data-look`, one word, so no two looks ever fight over a class.
//   - "rest": a day of the month, in the ink.
//   - "outside": a day of the month before or after, in the muted ink.
//   - "chosen": a chosen day, or an end of a range: the filled look in Electric Blue.
//   - "between": a day inside a range: the wash of the ink at 10 percent, behind the day and
//     as wide as the cell, so the days of a range read as one bar.
// An end of a range carries the same wash on its inner half, in `data-edge`, so the bar runs
// on behind its round corners. The package writes `data-today`, `data-disabled` and
// `data-hidden` on the cell itself.
const dayLook = function dayLook(
  day: DayProps["day"],
  modifiers: DayProps["modifiers"],
): string {
  if (modifiers.range_middle) {
    return "between";
  }
  if (modifiers.selected) {
    return "chosen";
  }
  return day.outside ? "outside" : "rest";
};

const edgeOf = function edgeOf(
  modifiers: DayProps["modifiers"],
): string | undefined {
  if (modifiers.range_start && !modifiers.range_end) {
    return "start";
  }
  if (modifiers.range_end && !modifiers.range_start) {
    return "end";
  }
  return undefined;
};

// A cell of a day is 40 pixels each way, and the day in its middle is a tile of 36. So 4 pixels
// stand between two days, across and down, and two chosen days side by side never touch. A
// disabled day is the button's disabled look: half as strong, and it takes no pointer. The wash
// of a range is drawn by the cell, behind its tile: as tall as the tile and as wide as the cell,
// so the days of one week read as one bar, and the bars of two weeks stand 4 pixels apart. An
// end of a range that stands at the edge of its week has no bar beside it, so it draws none.
//
// A range that runs over the end of a week is cut into one bar for each week. Each bar is a
// finished shape: where it ends at the edge of its week, or beside a day the month hides, it
// takes the corner of a control, the corner of the chosen day, and no bar ends in a square cut.
// That end takes the whole corner class and gives up its inner side, because only the whole
// class carries the continuous shape of the corner, which a class for one side does not.
const classesForDay = classNames(
  buttonClasses.disabled,
  "group/day relative size-10 p-0 text-center data-[look=between]:before:absolute data-[look=between]:before:inset-x-0 data-[look=between]:before:inset-y-0.5 data-[look=between]:before:bg-ink/quiet data-edge:before:absolute data-edge:before:inset-y-0.5 data-edge:before:w-1/2 data-edge:before:bg-ink/quiet data-[edge=end]:before:start-0 data-[edge=end]:first:before:hidden data-[edge=start]:before:end-0 data-[edge=start]:last:before:hidden",
  "data-[look=between]:first:before:rounded-control data-[look=between]:first:before:rounded-e-none data-[look=between]:last:before:rounded-control data-[look=between]:last:before:rounded-s-none",
  "data-[look=between]:has-[+[data-hidden]]:before:rounded-control data-[look=between]:has-[+[data-hidden]]:before:rounded-s-none [[data-hidden]+&]:data-[look=between]:before:rounded-control [[data-hidden]+&]:data-[look=between]:before:rounded-e-none",
  "data-[edge=start]:has-[+[data-hidden]]:before:hidden [[data-hidden]+&]:data-[edge=end]:before:hidden",
);

// A day is a real button, drawn as a tile of 36 pixels, in the small style with tabular figures,
// so the numbers keep one width. It takes a press in the whole cell of 40 pixels, through an
// unseen box that reaches 2 pixels past the tile on each side, so no press falls between two
// days. The cells stand edge on edge, so a day keeps its 40 pixels on a touch screen too: a
// box of 44 would cover the day beside it. The package writes its focus and moves it.
//
// The focus outline is the button's, inside the tile, because only 4 pixels stand between two
// days. On a chosen day the focus color would stand on a fill of the same blue, so there the
// outline takes the letters of the fill, and it stands 4 pixels in, so it reads as a ring
// inside the fill.
//
// Today is the number at the semi-bold weight with a line of 2 pixels under it, with round ends,
// as the current tab has: in Electric Blue, and in the letters of the fill on a chosen day.
const classesForDayButton = classNames(
  buttonClasses.focus,
  "relative mx-auto flex size-9 items-center justify-center rounded-control text-small text-ink tabular-nums transition-colors duration-motion select-none before:absolute before:-inset-0.5 focus-visible:outline-offset-focus-in-2 motion-reduce:transition-none [--day-mark:var(--role-electric-blue-ink)]",
  "group-data-[look=rest]/day:hover:bg-ink/quiet group-data-[look=between]/day:hover:bg-ink/quiet",
  "group-data-[look=outside]/day:text-muted-ink group-data-[look=outside]/day:hover:bg-ink/quiet",
  "group-data-[look=chosen]/day:bg-electric-blue-fill group-data-[look=chosen]/day:text-electric-blue-fill-ink group-data-[look=chosen]/day:outline-electric-blue-fill-ink group-data-[look=chosen]/day:hover:bg-electric-blue-fill-strong group-data-[look=chosen]/day:focus-visible:outline-offset-focus-in-4 group-data-[look=chosen]/day:[--day-mark:var(--role-electric-blue-fill-ink)]",
  "after:pointer-events-none after:absolute after:inset-x-2.5 after:bottom-1.5 after:hidden after:h-0.5 after:rounded-pill after:bg-(--day-mark) group-data-today/day:font-semi-bold group-data-today/day:after:block",
);

// The calendar is as wide as its days and 16 pixels of room around them: 312 pixels for one
// month, which fits a phone.
const classesForRoot = "w-fit p-4 text-ink";

// The classes of each piece the package draws. The caption, the month and the year, is the
// sub-heading style, thick, at the start, and the two buttons for the months stand at the end,
// level with it. The heads of the days are the small style in the muted ink. Two months stand
// side by side where they fit, 32 pixels apart, and one under the other where they don't.
const ownClasses: Partial<ClassNames> = {
  months: "relative flex flex-wrap gap-x-8 gap-y-6",
  month: "flex flex-col gap-2",
  month_caption: "flex h-10 items-center",
  caption_label: "text-sub-heading font-bold text-ink",
  nav: "absolute end-0 top-0 flex items-center gap-1",
  month_grid: "border-collapse",
  weekday: "h-8 w-10 p-0 text-small text-muted-ink",
  day: classesForDay,
  day_button: classesForDayButton,
  hidden: "invisible",
};

// The cell of one day. It is the package's own cell, with the look of the day written on it.
const CalendarDay = function CalendarDay(props: DayProps) {
  const { day, modifiers, ...cell } = props;
  return (
    <td
      data-slot="calendar-day"
      data-look={dayLook(day, modifiers)}
      data-edge={edgeOf(modifiers)}
      {...cell}
    />
  );
};

// The two buttons for the months: our Button in the ghost look in the ink, 40 pixels, with the
// chevron turned. They stand in a named group, not in a `nav`: they move the calendar, not the
// page. At the first or the last month a button is disabled in the Button's look, and it keeps
// the focus, so a person on it is never dropped to the top of the page.
const CalendarNav = function CalendarNav(props: NavProps) {
  const { onPreviousClick, onNextClick, previousMonth, nextMonth, className } =
    props;
  const { labels } = useDayPicker();
  return (
    <div
      data-slot="calendar-nav"
      role="group"
      aria-label={props["aria-label"]}
      className={className}>
      <Button
        variant="ghost"
        color="ink"
        size="icon"
        focusableWhenDisabled
        disabled={!previousMonth}
        aria-label={labels.labelPrevious(previousMonth)}
        onClick={onPreviousClick}>
        <IconChevron className="rotate-180" />
      </Button>
      <Button
        variant="ghost"
        color="ink"
        size="icon"
        focusableWhenDisabled
        disabled={!nextMonth}
        aria-label={labels.labelNext(nextMonth)}
        onClick={onNextClick}>
        <IconChevron />
      </Button>
    </div>
  );
};

// Our words for the buttons of the months and their group, in English. The package's own words
// are not ours. A calendar in another language keeps the words of its locale, or a caller
// passes its own `labels`. A day is named with its number as the button shows it, such as
// "Monday, June 1, 2026", where the package says "June 1st": the name a person hears holds
// the words a person sees.
const labelsInEnglish: Partial<Labels> = {
  labelNav: () => "Months",
  labelPrevious: () => "Previous month",
  labelNext: () => "Next month",
  labelDayButton: (date, modifiers, options, dates) => {
    const day = (dates ?? new DateLib(options)).format(
      date,
      "EEEE, MMMM d, yyyy",
    );
    const today = modifiers.today ? `Today, ${day}` : day;
    return modifiers.selected ? `${today}, selected` : today;
  },
};

// The caption with lists for the month and the year is left out: in 280 pixels, two lists in
// the look of our Native select and the two buttons don't fit on one line. So the caption is
// always the name of the month.
export type CalendarProps = DayPickerProps & {
  captionLayout?: "label";
};

// A month of days to choose from, on `react-day-picker`. It passes the props of the package
// through: `mode` ("single", "multiple" or "range"), `selected` and `onSelect`, `disabled`,
// `numberOfMonths`, `startMonth` and `endMonth`, `locale`, `weekStartsOn` and `today`. It
// shows the days of the months around, muted, and always six weeks, so it keeps one height
// from month to month.
//
// A caller must not forget `today` where the page is drawn on the server: the package reads
// the clock while it draws, and the server and the browser can stand on two sides of
// midnight. A calendar without a `mode` is only a picture of a month: its days are not buttons.
// The arrow keys, Page Up and Page Down, Home and End move between the days, and the package
// moves the focus itself.
export const Calendar = function Calendar({
  className,
  classNames: fromOutside,
  components,
  labels,
  locale,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  const isEnglish = (locale?.code ?? "en").startsWith("en");
  // Each class of a piece from outside wins over the part's own.
  const merged: Partial<ClassNames> = { ...ownClasses };
  for (const [key, value] of Object.entries(fromOutside ?? {})) {
    const piece = key as keyof ClassNames;
    merged[piece] = classNames(ownClasses[piece], value);
  }
  return (
    <DayPicker
      data-slot="calendar"
      fixedWeeks
      {...props}
      locale={locale}
      showOutsideDays={showOutsideDays}
      className={classNames(classesForRoot, className)}
      classNames={merged}
      labels={{ ...(isEnglish ? labelsInEnglish : {}), ...labels }}
      components={{ Day: CalendarDay, Nav: CalendarNav, ...components }}
    />
  );
};
