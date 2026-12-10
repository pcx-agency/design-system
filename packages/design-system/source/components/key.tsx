import { Fragment } from "react";
import type { ComponentProps, ReactNode } from "react";

import { classNames } from "../class-names.ts";

import {
  IconKeyBackspace,
  IconKeyCommand,
  IconKeyControl,
  IconKeyDown,
  IconKeyEnter,
  IconKeyEscape,
  IconKeyLeft,
  IconKeyOption,
  IconKeyRight,
  IconKeyShift,
  IconKeyTab,
  IconKeyUp,
} from "./icons.tsx";

// The keys that show a sign in place of a word. A caller names the key, and the Key draws its
// sign and gives a screen reader its name, so nobody types a sign by hand or forgets the name.
export type KeySign =
  | "command"
  | "shift"
  | "option"
  | "control"
  | "enter"
  | "backspace"
  | "tab"
  | "escape"
  | "up"
  | "down"
  | "left"
  | "right";

// Each sign with the name a screen reader says, and its mark, which the set of icons draws on
// its grid of 16 with the stroke of every mark.
const signs: Record<KeySign, { name: string; mark: typeof IconKeyCommand }> = {
  command: { name: "Command", mark: IconKeyCommand },
  shift: { name: "Shift", mark: IconKeyShift },
  option: { name: "Option", mark: IconKeyOption },
  control: { name: "Control", mark: IconKeyControl },
  enter: { name: "Enter", mark: IconKeyEnter },
  backspace: { name: "Backspace", mark: IconKeyBackspace },
  tab: { name: "Tab", mark: IconKeyTab },
  escape: { name: "Escape", mark: IconKeyEscape },
  up: { name: "Up arrow", mark: IconKeyUp },
  down: { name: "Down arrow", mark: IconKeyDown },
  left: { name: "Left arrow", mark: IconKeyLeft },
  right: { name: "Right arrow", mark: IconKeyRight },
};

export type KeyProps = Omit<ComponentProps<"kbd">, "children"> &
  (
    | {
        // The name of a key that shows a sign. The Key draws the sign and reads its name.
        sign: KeySign;
        children?: never;
      }
    | {
        sign?: undefined;
        // A letter, a number or a word, such as "S", "Ctrl" or "Enter".
        children?: ReactNode;
      }
  );

// A key of the keyboard, as a real `kbd`: 24 pixels tall and at least 24 wide, a hairline in
// the quiet line, the code font in the small style, and no fill. Its words stay selectable, so
// a person can copy a shortcut. ShadCN calls this part a kbd. A key shows a letter or a word as
// its children, or a sign by its `sign`: the sign is drawn with the stroke of the icons, at
// the height of a capital, and hidden from a screen reader, which reads the name of the key in
// its place. Never type a sign as text. Inside a hint the line, the letters and the sign take
// the ground, which reads on the dark field. Inside a highlighted row of a menu they take the
// letters of that row.
export const Key = function Key({
  sign,
  className,
  children,
  ...props
}: KeyProps) {
  const shown = sign === undefined ? undefined : signs[sign];
  const Sign = shown?.mark;
  return (
    <kbd
      data-slot="key"
      className={classNames(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-control-in-2 border border-line px-1.5 font-mono text-small whitespace-nowrap text-ink in-data-highlighted:border-electric-blue-fill-ink in-data-highlighted:text-electric-blue-fill-ink in-data-[slot=hint-content]:border-ground in-data-[slot=hint-content]:text-ground",
        className,
      )}
      {...props}>
      {shown === undefined || Sign === undefined ? (
        children
      ) : (
        <Fragment>
          {/* The box of a sign is the box of an icon, 16 pixels, whose drawing keeps clear of
              its edges, so the box gives back 4 pixels at each side and a key of one sign is a
              square, as a key of one letter is. */}
          <Sign data-slot="key-sign" className="-mx-1 shrink-0" />
          <span className="sr-only">{shown.name}</span>
        </Fragment>
      )}
    </kbd>
  );
};

export type KeyGroupProps = ComponentProps<"kbd">;

// Two keys or more that are pressed together, as a `kbd` around them, with 4 pixels between
// the keys. A plus sign between two keys is the caller's own words: write it as text, hidden
// from a screen reader if the keys are enough.
export const KeyGroup = function KeyGroup({
  className,
  ...props
}: KeyGroupProps) {
  return (
    <kbd
      data-slot="key-group"
      className={classNames("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
};
