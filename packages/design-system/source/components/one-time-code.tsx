"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { createContext, useContext, useMemo } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { inputVariants } from "./input.tsx";

// What the root tells its characters: how many there are, which gives each
// its name, and whether the caller marked the whole code as wrong.
type OneTimeCodeContextValue = {
  length: number;
  isInvalid: boolean;
};

const OneTimeCodeContext = createContext<OneTimeCodeContextValue>({
  length: 0,
  isInvalid: false,
});

// The look of one character, on top of the look of the Input, which gives it the line of a field,
// the letters and the look of an error and of a part that can't be used. A character is a square 40
// pixels on a side, the height of the Input, with the letters of the code font in the middle, in
// digits of one width. The characters of a group stand edge on edge: each one after the first steps
// back over the line of the one before it, so the two share one line, and only the two ends of the
// group have the corner of a control. Each end takes the whole corner class and gives up its inner
// side, because only the whole class carries the continuous shape of the corner, which a class for
// one side does not. The focus outline stands on the whole code, never on one character: the
// character under the keyboard shows the caret and a quiet field of the focus color, so a person
// sees where the next digit goes. A digit there is selected, so a new one takes its place, and the
// field alone shows it: a selection in the color of the page would stand as a second mark. Its
// colors are the only thing that moves, and with reduced motion they change at once.
export const oneTimeCodeClasses =
  "size-10 rounded-none px-0 text-center font-mono tabular-nums first:rounded-control first:rounded-e-none last:rounded-control last:rounded-s-none not-first:-ms-px focus-visible:bg-focus/20 selection:bg-transparent selection:text-ink motion-reduce:transition-none";

// The focus of the code, on the root: the outline of the button, around the whole code, for as
// long as any of its characters has the focus. A person reads the code as one field, so it
// shows its focus as the Input does, and the outline never moves while the focus walks from one
// character to the next. Each character gives up the outline the Input would draw on it.
const oneTimeCodeFocus =
  "outline-focus has-[[data-slot=one-time-code-input]:focus-visible]:outline-(length:--line-strong) has-[[data-slot=one-time-code-input]:focus-visible]:outline-offset-3 [&_[data-slot=one-time-code-input]:focus-visible]:outline-none";

// The quiet field of the character under the keyboard, held on, for a picture of the focus
// that no keyboard holds. The character draws the same field while it has the focus.
export const oneTimeCodeCurrent = "bg-focus/20";

export type OneTimeCodeProps = Omit<
  OTPField.Root.Props,
  "className" | "length"
> & {
  // How many characters the code has, which is the number of `OneTimeCodeInput` inside.
  length: number;
  // Classes from outside win over the part's own.
  className?: string;
};

// The field for a short code sent by email or by message, on Base UI's one-time code field. It
// holds one or more `OneTimeCodeGroup`, with a `OneTimeCodeSeparator` between two of them, and
// `length` characters in all. Inside a `Field` it takes the label of the field as the name of the
// first character, and the part names every other one ("Character 2 of 6") by itself. Outside
// a field, point a `Label` at the first character with the `id` of this part, and mark an error
// with `aria-invalid`, as on an Input. A code is typed or pasted, and Base UI spreads it over
// the characters. The first character carries the code that a phone offers from a message.
// Never ask for a code of letters with the number pad: set `validationType` and `inputMode`.
export const OneTimeCode = function OneTimeCode({
  length,
  className,
  "aria-invalid": ariaInvalid,
  ...props
}: OneTimeCodeProps) {
  const isInvalid = ariaInvalid === true || ariaInvalid === "true";
  const value = useMemo(() => ({ length, isInvalid }), [length, isInvalid]);
  return (
    <OneTimeCodeContext.Provider value={value}>
      <OTPField.Root
        data-slot="one-time-code"
        length={length}
        className={classNames(
          oneTimeCodeFocus,
          "flex w-fit max-w-full items-center gap-2 rounded-control",
          className,
        )}
        {...props}
      />
    </OneTimeCodeContext.Provider>
  );
};

export type OneTimeCodeGroupProps = ComponentProps<"div">;

// Characters that stand together, edge on edge, with their lines shared. A code in one group
// is one box of characters. A code in two groups has a `OneTimeCodeSeparator` between them.
// It has no role: the root is the group of the code for a screen reader.
export const OneTimeCodeGroup = function OneTimeCodeGroup({
  className,
  ...props
}: OneTimeCodeGroupProps) {
  return (
    <div
      data-slot="one-time-code-group"
      className={classNames("isolate flex", className)}
      {...props}
    />
  );
};

export type OneTimeCodeInputProps = Omit<
  OTPField.Input.Props,
  "className" | "size"
> & {
  // The place of the character in the code, counting from zero, in the order they stand. It
  // gives every character after the first its name, such as "Character 2 of 6", and a caller
  // can't leave it out. The first character is named by the label of the field.
  index: number;
  // Classes from outside win over the part's own.
  className?: string;
};

// One character of the code, a real input, so a phone and a screen reader treat it as one. It
// stands in a square of 40 pixels, and leaves the focus outline to the root. The
// characters stand in the tab order as one stop, and the arrow keys, Home and End walk between
// them. The press target of a touch screen is
// the character itself: characters stand edge on edge with no room between them, so a taller
// target would cover the one beside it.
export const OneTimeCodeInput = function OneTimeCodeInput({
  index,
  className,
  ...props
}: OneTimeCodeInputProps) {
  const { length, isInvalid } = useContext(OneTimeCodeContext);
  return (
    <OTPField.Input
      data-slot="one-time-code-input"
      aria-label={
        index === 0 ? undefined : `Character ${index + 1} of ${length}`
      }
      {...(isInvalid ? { "aria-invalid": true } : {})}
      className={classNames(inputVariants(), oneTimeCodeClasses, className)}
      {...props}
    />
  );
};

export type OneTimeCodeSeparatorProps = ComponentProps<"div">;

// A line between two groups, 8 pixels long, in the quiet line, with round ends. It is only for
// the eye, so a screen reader passes it by.
export const OneTimeCodeSeparator = function OneTimeCodeSeparator({
  className,
  ...props
}: OneTimeCodeSeparatorProps) {
  return (
    <div
      data-slot="one-time-code-separator"
      aria-hidden="true"
      className={classNames(
        "h-px w-2 shrink-0 rounded-pill bg-field-line",
        className,
      )}
      {...props}
    />
  );
};
