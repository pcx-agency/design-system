"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { createContext, useContext, useMemo } from "react";
import type { ComponentProps, MouseEvent } from "react";

import { classNames } from "../class-names.ts";

import { inputVariants } from "./input.tsx";
import { oneTimeCodeClasses } from "./one-time-code-classes.ts";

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

// The focus of the code, on the root: the outline of the button, around the whole code, for as
// long as any of its characters has the focus. A person reads the code as one field, so it
// shows its focus as the Input does, and the outline never moves while the focus walks from one
// character to the next. Each character gives up the outline the Input would draw on it.
const oneTimeCodeFocus =
  "outline-focus has-[[data-slot=one-time-code-input]:focus-visible]:outline-(length:--line-strong) has-[[data-slot=one-time-code-input]:focus-visible]:outline-offset-focus [&_[data-slot=one-time-code-input]:focus-visible]:outline-none";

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
//
// On a touch screen a character takes a press within 44 pixels high, the touch target of the
// system, and keeps its own width, because the characters stand side by side: its target grows
// up and down only, as an item of the Toggle group does. An input draws no box of its own around
// itself, so the group reaches 2 pixels above and below its characters, with a padding that a
// margin of the same size takes back, and hands a press there to the character over it, as
// Base UI does with a press on the character itself. Nothing moves and nothing is drawn. The
// press is handed on at the click, because a phone sends its mouse events only to an element
// that answers to a click, and the mouse down on that room keeps the focus where it is.
export const OneTimeCodeGroup = function OneTimeCodeGroup({
  className,
  onClick,
  onMouseDown,
  ...props
}: OneTimeCodeGroupProps) {
  // Only a press on the room above or below the characters lands on the group itself.
  const keepFocus = function keepFocus(event: MouseEvent<HTMLDivElement>) {
    onMouseDown?.(event);
    if (!event.defaultPrevented && event.target === event.currentTarget) {
      event.preventDefault();
    }
  };
  const pressCharacter = function pressCharacter(
    event: MouseEvent<HTMLDivElement>,
  ) {
    onClick?.(event);
    if (event.defaultPrevented || event.target !== event.currentTarget) {
      return;
    }
    const character = [
      ...event.currentTarget.querySelectorAll<HTMLInputElement>(
        ":scope > [data-slot=one-time-code-input]",
      ),
    ].find((input) => {
      const box = input.getBoundingClientRect();
      return event.clientX >= box.left && event.clientX < box.right;
    });
    if (character === undefined || character.disabled) {
      return;
    }
    character.focus();
    character.select();
  };

  return (
    // The group has no role of its own. The press only hands the focus to a character, which
    // the keyboard reaches without it.
    /* eslint-disable-next-line jsx-a11y/click-events-have-key-events,
      jsx-a11y/no-static-element-interactions */
    <div
      data-slot="one-time-code-group"
      className={classNames(
        "isolate flex pointer-coarse:-my-0.5 pointer-coarse:py-0.5",
        className,
      )}
      onClick={pressCharacter}
      onMouseDown={keepFocus}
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
// stands in a square of 40 pixels, and leaves the focus outline to the root. The characters
// stand in the tab order as one stop, and the arrow keys, Home and End walk between them. On a
// touch screen its target is 44 pixels high and as wide as the character: the group takes the
// press above and below it, because an input draws no box of its own around itself.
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

// A line between two groups, 8 pixels long and a hairline thick, in the quiet line, with round
// ends. The hairline is the token every line reads. It is only for the eye, so a screen reader
// passes it by.
export const OneTimeCodeSeparator = function OneTimeCodeSeparator({
  className,
  ...props
}: OneTimeCodeSeparatorProps) {
  return (
    <div
      data-slot="one-time-code-separator"
      aria-hidden="true"
      className={classNames(
        "h-(--line-hairline) w-2 shrink-0 rounded-pill bg-field-line",
        className,
      )}
      {...props}
    />
  );
};
