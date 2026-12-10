"use client";

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import {
  buttonGroupVariants,
  defaultDirection,
} from "./button-group-classes.ts";
import { inputVariants } from "./input.tsx";
import { Separator } from "./separator.tsx";
import type { SeparatorProps } from "./separator.tsx";

// The outline of the group, from a field that stands in it and has the focus. Its color is named
// at all times, and only its line waits for the focus, as on a button.
const outlineFromField =
  "rounded-control outline-focus has-[>:is([data-slot=input],[data-slot=select-trigger]):focus-visible]:outline-(length:--line-strong) has-[>:is([data-slot=input],[data-slot=select-trigger]):focus-visible]:outline-offset-focus [&>:is([data-slot=input],[data-slot=select-trigger])]:outline-none";

type ButtonGroupOrientation = NonNullable<
  VariantProps<typeof buttonGroupVariants>["orientation"]
>;

// What the group hands to its separators: which way the group runs, so a separator in a row is
// a vertical line and one in a column is a horizontal line.
const ButtonGroupContext =
  createContext<ButtonGroupOrientation>(defaultDirection);

export type ButtonGroupProps = Omit<ComponentProps<"div">, "className"> &
  VariantProps<typeof buttonGroupVariants> & {
    // Classes from outside win over the group's own.
    className?: string;
  };

// Buttons that belong together, joined into one shape. It holds the `Button` of the design
// system in any look, and also an `Input` or a `SelectTrigger` beside a button. It is a group,
// so a caller gives it an `aria-label` that says what the buttons are for. A caller must not
// put a gap or a margin on the items: the group joins them, and only a group inside a group
// stands apart. A field in the group must be a child of the group itself, because the group
// reads the focus from it.
export const ButtonGroup = function ButtonGroup({
  className,
  orientation,
  ...props
}: ButtonGroupProps) {
  const direction = orientation ?? defaultDirection;
  return (
    <ButtonGroupContext.Provider value={direction}>
      <div
        data-slot="button-group"
        data-orientation={direction}
        role="group"
        className={classNames(
          buttonGroupVariants({ orientation: direction }),
          outlineFromField,
          className,
        )}
        {...props}
      />
    </ButtonGroupContext.Provider>
  );
};

// The line between two filled buttons is the letters of their fill, at 60 percent, so it reads
// against that fill in both themes. No single color does: the ground vanishes on the dark
// purple, and the ink on the yellow. Each color of the button names the role of its letters.
const buttonGroupSeparatorVariants = cva("", {
  variants: {
    color: {
      "deep-tech-purple": "bg-(color:--role-deep-tech-purple-fill-ink)/60",
      "electric-blue": "bg-(color:--role-electric-blue-fill-ink)/60",
      "digital-pink": "bg-(color:--role-digital-pink-fill-ink)/60",
      "innovation-yellow": "bg-(color:--role-innovation-yellow-fill-ink)/60",
      "ink": "bg-(color:--role-ground)/60",
      "dark-ink": "bg-(color:--role-light-ink)/60",
      "light-ink": "bg-(color:--role-dark-ink)/60",
    },
  },
  defaultVariants: {
    color: "electric-blue",
  },
});

export type ButtonGroupSeparatorProps = Omit<SeparatorProps, "color"> &
  VariantProps<typeof buttonGroupSeparatorVariants>;

// The line between two filled buttons, as the `Separator` of the design system. It takes the
// direction across the group, and the `color` of the buttons on either side, so its line reads
// against their fill. It stands between two items, never first or last, and it has the height or
// the width of the group.
export const ButtonGroupSeparator = function ButtonGroupSeparator({
  className,
  color,
  orientation,
  ...props
}: ButtonGroupSeparatorProps) {
  const direction = useContext(ButtonGroupContext);
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={
        orientation ?? (direction === "horizontal" ? "vertical" : "horizontal")
      }
      className={classNames(buttonGroupSeparatorVariants({ color }), className)}
      {...props}
    />
  );
};

// The sizes of the cell of words, which are the sizes of the button beside it. A field has one
// size, the default one, so the cell takes it from `inputVariants` and names the other two
// here, on top of it: the height, the side room and the letters a field had at those sizes.
const buttonGroupTextVariants = cva("", {
  variants: {
    size: {
      small: "h-8 px-3 text-small pointer-coarse:text-body",
      default: "",
      large: "h-12 px-5 text-sub-heading/7 font-medium tracking-normal",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export type ButtonGroupTextProps = Omit<ComponentProps<"div">, "className"> &
  VariantProps<typeof buttonGroupTextVariants> & {
    // Classes from outside win over the cell's own.
    className?: string;
  };

// A quiet cell of words in the group. It is built from `inputVariants`, so it has the line, the
// corner, the height and the padding of a field, and it takes the muted ink. Use it for a unit
// or the start of an address beside an input. It does nothing when it is pressed. It takes the
// size of the button beside it, so the two stand on one line.
export const ButtonGroupText = function ButtonGroupText({
  className,
  size,
  ...props
}: ButtonGroupTextProps) {
  return (
    <div
      data-slot="button-group-text"
      className={classNames(
        inputVariants(),
        buttonGroupTextVariants({ size }),
        "flex w-auto shrink-0 items-center gap-2 text-muted-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
};
