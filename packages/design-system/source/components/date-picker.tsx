"use client";

import { Field as PrimitiveField } from "@base-ui/react/field";
import { useCallback, useId, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

import { classNames } from "../class-names.ts";

import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { Calendar } from "./calendar.tsx";
import type {
  CalendarLocale,
  CalendarProps,
  CalendarRange,
} from "./calendar.tsx";
import { IconCalendar } from "./icons.tsx";
import { PopUp, PopUpContent, PopUpTrigger } from "./pop-up.tsx";

// A date picker is our Pop-up with our Button as its trigger and the Calendar inside it. The
// date on the trigger is written by the browser's own `Intl.DateTimeFormat`, in the language of
// `locale`, English unless a caller says another, so the server and the browser write it alike.
//
// Send a date to a server as its year, month and day, such as "2026-06-12", never as a `Date`:
// a `Date` is a moment, and in another time zone that moment falls on another day.

// The width from which a range shows two months side by side: the tablet width of the theme.
const wideQuery = "(min-width: 961px)";

// Whether the window is at least as wide as the tablet, and a way to hear it change. They touch
// the window only when React calls them, in the browser.
const subscribeToWidth = function subscribeToWidth(onChange: () => void) {
  const list = window.matchMedia(wideQuery);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
};
const isWindowWide = function isWindowWide(): boolean {
  return window.matchMedia(wideQuery).matches;
};
const isServerWide = function isServerWide(): boolean {
  return false;
};

// The server and the first draw take a narrow window, so a range starts with one month, and
// the picker reads the window once it is in the browser.
const useIsWide = function useIsWide(): boolean {
  return useSyncExternalStore(subscribeToWidth, isWindowWide, isServerWide);
};

// A value a caller holds, or the picker's own when the caller only gives a first one. A
// caller that holds an empty value passes `null`.
const useChosen = function useChosen<Value>(
  value: Value | null | undefined,
  defaultValue: Value | undefined,
  onValueChange: ((next: Value | undefined) => void) | undefined,
) {
  const [own, setOwn] = useState(defaultValue);
  const current = value === undefined ? own : (value ?? undefined);
  const choose = function choose(next: Value | undefined) {
    if (value === undefined) {
      setOwn(next);
    }
    onValueChange?.(next);
  };
  return [current, choose] as const;
};

// The ID of the label of the Field around the picker, read from the page once the trigger is
// drawn, so the trigger is named by the label and the date together. The words of the trigger
// hand their element to `takeLabel`, which looks around it once.
const useLabelling = function useLabelling() {
  const [labelling, setLabelling] = useState<string>();
  const takeLabel = useCallback((node: HTMLElement | null) => {
    const label = node
      ?.closest("[data-slot=field]")
      ?.querySelector("[data-slot=field-label]");
    if (label instanceof HTMLLabelElement && label.id) {
      setLabelling(label.id);
    }
  }, []);
  return [labelling, takeLabel] as const;
};

// A day as the Field holds it: its year, month and day, such as "2026-06-12", read in the time
// zone of the browser. It is never built with `toISOString`, which writes the moment in UTC and
// gives the day before or after in many time zones.
const isoDayOf = function isoDayOf(day: Date): string {
  const year = String(day.getFullYear()).padStart(4, "0");
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const date = String(day.getDate()).padStart(2, "0");
  return `${year}-${month}-${date}`;
};

// The first day the person reaches with the keyboard when the picker opens: the chosen day,
// else today, else the first day of the month. The package gives that one day `tabindex="0"`.
const focusTargetOf = function focusTargetOf(calendarId: string) {
  return (
    document
      .getElementById(calendarId)
      ?.querySelector<HTMLElement>(
        '[role="gridcell"] > button[tabindex="0"]',
      ) ?? true
  );
};

type PickerFrameProps = {
  // The slot of the picker, which its trigger carries.
  "data-slot": string;
  "open": boolean;
  "onOpenChange": (open: boolean) => void;
  "text": ReactNode;
  // What the Field holds: an ISO day, two joined by a slash for a range, or "" for none.
  "value": string;
  "isEmpty": boolean;
  "label": string | undefined;
  "size": ButtonProps["size"];
  "isDisabled": boolean;
  "calendarId": string;
  "className": string | undefined;
  "children": ReactNode;
};

// What both pickers share: the trigger, named by the label and the date, and the panel with
// the calendar in it, with no room of its own around the calendar's.
//
// The trigger is the control of Base UI's field, as an input in our Field is. Inside a Field,
// the label's `for` points at it, so a press on the label opens the picker, and the field ties
// its description and its error to it with `aria-describedby` and says `aria-invalid` while it
// is invalid. Outside a Field, the control adds none of these. The control holds the chosen
// day as its value, so the Field's `validate` and the values of a Form receive it, and a pick
// or a clear tells the Field it changed: it turns dirty and checks itself if its mode asks.
const PickerFrame = function PickerFrame({
  "data-slot": slot,
  open,
  onOpenChange,
  text,
  value,
  isEmpty,
  label,
  size,
  isDisabled,
  calendarId,
  className,
  children,
}: PickerFrameProps) {
  const ownNameId = useId();
  const valueId = useId();
  const [labelling, takeLabel] = useLabelling();
  const nameId = labelling ?? (label === undefined ? undefined : ownNameId);
  return (
    <PopUp open={open} onOpenChange={onOpenChange}>
      <PopUpTrigger
        data-slot={slot}
        disabled={isDisabled}
        aria-labelledby={[nameId, valueId].filter(Boolean).join(" ")}
        render={
          <PrimitiveField.Control
            value={value}
            render={
              <Button
                variant="outline"
                color="ink"
                size={size}
                className={classNames("justify-start", className)}
              />
            }
          />
        }>
        <IconCalendar data-icon="inline-start" />
        {label === undefined || labelling ? null : (
          <span id={ownNameId} className="sr-only">
            {label}
          </span>
        )}
        <span
          ref={takeLabel}
          id={valueId}
          data-slot="date-picker-value"
          className={classNames("truncate", isEmpty && "text-muted-ink")}>
          {text}
        </span>
      </PopUpTrigger>
      <PopUpContent
        aria-labelledby={nameId}
        initialFocus={() => focusTargetOf(calendarId)}
        className="w-auto p-0">
        {children}
      </PopUpContent>
    </PopUp>
  );
};

// What the calendar of a picker takes from the caller: the days that can't be chosen, the
// first and the last month, today, and the first day of the week.
type CalendarLimits = Pick<
  CalendarProps,
  "disabled" | "startMonth" | "endMonth" | "today" | "weekStartsOn"
>;

type PropsForPickers = CalendarLimits & {
  // The words on the trigger while no date is chosen, in the muted ink.
  placeholder?: string;
  // The three heights of the Button.
  size?: ButtonProps["size"];
  // The language of the calendar and of the date on the trigger.
  locale?: CalendarLocale;
  // The whole picker can't be used: the Button's disabled look.
  isDisabled?: boolean;
  // The name of the picker outside a Field. Inside a Field, the label of the field names it.
  label?: string;
  // Classes from outside win over the trigger's own, such as a width.
  className?: string;
};

export type DatePickerProps = PropsForPickers & {
  value?: Date | null;
  defaultValue?: Date;
  onValueChange?: (value: Date | undefined) => void;
};

// A picker of one day. Choosing a day closes it, and the focus returns to the trigger. It opens
// on the month of the chosen day, else on the month of `today`.
//
// The name of the trigger for a screen reader is the label of the field and the chosen date,
// such as "Due day, June 12, 2026". Put the picker in our `Field`, with the field's `label`: the
// picker finds the label around it and names its trigger with it. Outside a Field, give `label`.
// A caller must not forget either, or the trigger says the date alone.
export const DatePicker = function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  size = "default",
  locale,
  isDisabled = false,
  label,
  className,
  today,
  ...limits
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [chosen, choose] = useChosen(value, defaultValue, onValueChange);
  const calendarId = useId();
  const written = new Intl.DateTimeFormat(locale?.code ?? "en-US", {
    dateStyle: "long",
  });
  return (
    <PickerFrame
      data-slot="date-picker"
      open={open}
      onOpenChange={setOpen}
      text={chosen ? written.format(chosen) : placeholder}
      value={chosen ? isoDayOf(chosen) : ""}
      isEmpty={!chosen}
      label={label}
      size={size}
      isDisabled={isDisabled}
      calendarId={calendarId}
      className={className}>
      <Calendar
        {...limits}
        id={calendarId}
        mode="single"
        required
        selected={chosen}
        onSelect={(day) => {
          choose(day);
          setOpen(false);
        }}
        defaultMonth={chosen ?? today}
        today={today}
        locale={locale}
      />
    </PickerFrame>
  );
};

export type DateRangePickerProps = PropsForPickers & {
  value?: CalendarRange | null;
  defaultValue?: CalendarRange;
  onValueChange?: (value: CalendarRange | undefined) => void;
};

// A picker of a range of days. The first press starts a new range and the second ends it, and
// only then does the picker close and the focus return to the trigger. It shows two months side
// by side from the tablet width, and one below it, so it fits a phone. Its name is wired as the
// Date picker's: the label of the field, or `label`, and the range.
export const DateRangePicker = function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  size = "default",
  locale,
  isDisabled = false,
  label,
  className,
  today,
  ...limits
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [chosen, choose] = useChosen(value, defaultValue, onValueChange);
  const isWide = useIsWide();
  const calendarId = useId();
  const written = new Intl.DateTimeFormat(locale?.code ?? "en-US", {
    dateStyle: "long",
  });
  const from = chosen?.from;
  const to = chosen?.to;
  // A whole range is written as one, such as "June 16 – 26, 2026". A range with only its first
  // day says that day, and that the range runs on from it. The server and the browser put
  // different spaces around the dash (a thin space or a plain one), so every space is made
  // plain, and the browser takes over the words the server wrote without a mismatch.
  const text = from
    ? to
      ? written.formatRange(from, to).replaceAll(/\s/gu, " ")
      : `${written.format(from)} –`
    : placeholder;
  return (
    <PickerFrame
      data-slot="date-range-picker"
      open={open}
      onOpenChange={setOpen}
      text={text}
      value={from && to ? `${isoDayOf(from)}/${isoDayOf(to)}` : ""}
      isEmpty={!from}
      label={label}
      size={size}
      isDisabled={isDisabled}
      calendarId={calendarId}
      className={className}>
      <Calendar
        {...limits}
        id={calendarId}
        mode="range"
        resetOnSelect
        selected={chosen}
        onSelect={(range) => {
          choose(range);
          if (from && !to && range?.to) {
            setOpen(false);
          }
        }}
        numberOfMonths={isWide ? 2 : 1}
        defaultMonth={from ?? today}
        today={today}
        locale={locale}
      />
    </PickerFrame>
  );
};
