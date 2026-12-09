import { Fragment } from "react";
import type { ComponentProps, ReactNode } from "react";

import { classNames } from "../class-names.ts";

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

// Each sign with the name a screen reader says, and its drawing on the grid of 16 of the icons.
// A font draws these signs thin and small, and each system draws them from another font, or
// not at all, so the Key draws them itself. The drawing of a sign stands about 10 pixels tall,
// the height of a capital of the code font beside it, with the stroke of the icons.
const signs: Record<KeySign, { name: string; path: string }> = {
  // Four loops around a square, the sign of the Command key of a Mac.
  command: {
    name: "Command",
    path: "M9.75 4.5v7a1.75 1.75 0 1 0 1.75-1.75h-7a1.75 1.75 0 1 0 1.75 1.75v-7a1.75 1.75 0 1 0-1.75 1.75h7a1.75 1.75 0 1 0-1.75-1.75",
  },
  // A hollow arrow that points up.
  shift: {
    name: "Shift",
    path: "M8 2.75 13 8.25h-2.75v5h-4.5v-5H3z",
  },
  // A line that turns down from the top to the bottom, beside a short line at the top.
  option: {
    name: "Option",
    path: "M2.75 3.25h3.5l3.5 9.5h3.5M9.5 3.25h3.75",
  },
  // A chevron that points up.
  control: {
    name: "Control",
    path: "M3.25 10.5 8 5l4.75 5.5",
  },
  // A line that comes down and turns back to the start, with its arrow.
  enter: {
    name: "Enter",
    path: "M13.25 3.25V8a1.5 1.5 0 0 1-1.5 1.5h-9M5.75 6.5l-3 3 3 3",
  },
  // A key that points to the start, with a cross in it.
  backspace: {
    name: "Backspace",
    path: "M5.5 3.25h7a1.5 1.5 0 0 1 1.5 1.5v6.5a1.5 1.5 0 0 1-1.5 1.5h-7L2 8zM7.75 6l4 4M11.75 6l-4 4",
  },
  // An arrow that points to the end, up against a bar.
  tab: {
    name: "Tab",
    path: "M2.75 8h8.5M8 4.75 11.25 8 8 11.25M13.25 3.25v9.5",
  },
  // A broken circle, with an arrow out of its gap to the top start corner.
  escape: {
    name: "Escape",
    path: "M8.75 3.75a4.75 4.75 0 1 1-5 5M2.75 6V2.75H6M3 3l5 5",
  },
  // The four arrows.
  up: { name: "Up arrow", path: "M8 13.25V2.75M3.75 7 8 2.75 12.25 7" },
  down: { name: "Down arrow", path: "M8 2.75v10.5M3.75 9 8 13.25 12.25 9" },
  left: { name: "Left arrow", path: "M13.25 8H2.75M7 3.75 2.75 8 7 12.25" },
  right: { name: "Right arrow", path: "M2.75 8h10.5M9 3.75 13.25 8 9 12.25" },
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
  return (
    <kbd
      data-slot="key"
      className={classNames(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-control-in-2 border border-line px-1.5 font-mono text-small whitespace-nowrap text-ink in-data-highlighted:border-electric-blue-fill-ink in-data-highlighted:text-electric-blue-fill-ink in-data-[slot=hint-content]:border-ground in-data-[slot=hint-content]:text-ground",
        className,
      )}
      {...props}>
      {sign === undefined ? (
        children
      ) : (
        <Fragment>
          {/* The box of a sign is the box of an icon, 16 pixels, whose drawing keeps clear of
              its edges, so the box gives back 4 pixels at each side and a key of one sign is a
              square, as a key of one letter is. */}
          <svg
            data-slot="key-sign"
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="-mx-1 shrink-0">
            <path d={signs[sign].path} />
          </svg>
          <span className="sr-only">{signs[sign].name}</span>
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
