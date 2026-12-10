import { Checkbox as PrimitiveCheck } from "@base-ui/react/checkbox";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

import { IconCheck } from "./icons.tsx";

// The look of a check box, as classes.
//
// A color gives the box four values, each one a role: its fill, that fill under the pointer,
// the mark on the fill, and its ink. They are the button's, under the names of the check box.
//
// Off, the line is the ink of its color at full strength, so the box follows its color, and one
// in `light-ink` or `dark-ink` is found on the field it is made for. Under the pointer the
// ground takes that ink at 10 percent and the line stays.
//
// In an error the box takes the error theme whole, on or off: its four values turn to the roles
// of an error, so the line, the fill, the fill under the pointer and the mark all follow, and
// no part of the box keeps its own color. Base UI sets `data-invalid` where a field marks the
// box, and a caller who stands outside a field sets `aria-invalid`.
//
// A box that is on, or is indeterminate, is its fill with a line in the ink of its color. The
// line of every state is named, so the box animates between them. The color of the focus
// outline is named at all times, and only its line waits for the focus, as in the button.
//
// On a touch screen the box takes a press within 44 pixels each way: an unseen box, centered
// on it, as in the button.
//
// On a line of words the box stands on the middle of the line. Left to the line, an empty box
// stands on its bottom edge and a checked one on its mark, so the box would jump as it is
// checked, in the cell of a table for one.
//
// The corner is half the corner of a control, written by hand. The whole corner is made for a
// control 32 to 48 pixels tall, and it would round a box of 20 pixels into a circle, which is
// the shape of a radio. No utility draws half of it, so the class names the radius, and the
// continuous shape that `rounded-control` brings by itself, so the box still matches a control.
export const variantsForCheck = cva(
  "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2 inline-flex size-5 shrink-0 align-middle items-center justify-center rounded-[calc(var(--radius-control)/2)] border [corner-shape:squircle] transition-colors duration-motion select-none focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-3 outline-focus data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:[--check-fill:var(--role-error-fill)] aria-invalid:[--check-fill-ink:var(--role-error-fill-ink)] aria-invalid:[--check-fill-strong:var(--role-error-fill-strong)] aria-invalid:[--check-ink:var(--role-error-ink)] data-invalid:[--check-fill:var(--role-error-fill)] data-invalid:[--check-fill-ink:var(--role-error-fill-ink)] data-invalid:[--check-fill-strong:var(--role-error-fill-strong)] data-invalid:[--check-ink:var(--role-error-ink)] data-unchecked:border-(color:--check-ink) data-unchecked:bg-transparent data-unchecked:hover:border-(color:--check-ink) data-unchecked:hover:bg-(color:--check-ink)/10 data-checked:border-(color:--check-ink) data-checked:bg-(color:--check-fill) data-checked:text-(color:--check-fill-ink) data-checked:hover:border-(color:--check-ink) data-checked:hover:bg-(color:--check-fill-strong) data-indeterminate:border-(color:--check-ink) data-indeterminate:bg-(color:--check-fill) data-indeterminate:text-(color:--check-fill-ink) data-indeterminate:hover:border-(color:--check-ink) data-indeterminate:hover:bg-(color:--check-fill-strong)",
  {
    variants: {
      color: {
        "deep-tech-purple":
          "[--check-fill:var(--role-deep-tech-purple-fill)] [--check-fill-ink:var(--role-deep-tech-purple-fill-ink)] [--check-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--check-ink:var(--role-deep-tech-purple-ink)]",
        "electric-blue":
          "[--check-fill:var(--role-electric-blue-fill)] [--check-fill-ink:var(--role-electric-blue-fill-ink)] [--check-fill-strong:var(--role-electric-blue-fill-strong)] [--check-ink:var(--role-electric-blue-ink)]",
        "digital-pink":
          "[--check-fill:var(--role-digital-pink-fill)] [--check-fill-ink:var(--role-digital-pink-fill-ink)] [--check-fill-strong:var(--role-digital-pink-fill-strong)] [--check-ink:var(--role-digital-pink-ink)]",
        "innovation-yellow":
          "[--check-fill:var(--role-innovation-yellow-fill)] [--check-fill-ink:var(--role-innovation-yellow-fill-ink)] [--check-fill-strong:var(--role-innovation-yellow-fill-strong)] [--check-ink:var(--role-innovation-yellow-ink)]",
        // The ink of the theme: light in the dark theme, dark in the light one.
        "ink":
          "[--check-fill:var(--role-ink)] [--check-fill-ink:var(--role-ground)] [--check-fill-strong:var(--role-ink-strong)] [--check-ink:var(--role-ink)]",
        // The two inks that stay the same in every theme, for a box on a color field.
        "dark-ink":
          "[--check-fill:var(--role-dark-ink)] [--check-fill-ink:var(--role-light-ink)] [--check-fill-strong:var(--role-dark-ink-strong)] [--check-ink:var(--role-dark-ink)]",
        "light-ink":
          "[--check-fill:var(--role-light-ink)] [--check-fill-ink:var(--role-dark-ink)] [--check-fill-strong:var(--role-light-ink-strong)] [--check-ink:var(--role-light-ink)]",
      },
    },
    defaultVariants: {
      color: "electric-blue",
    },
  },
);

export type PropsForCheck = Omit<
  PrimitiveCheck.Root.Props,
  "className" | "color"
> &
  VariantProps<typeof variantsForCheck> & {
    // Classes from outside win over the box's own.
    className?: string;
  };

// A check box on Base UI, for a choice that is on or off. It is the box alone and has no label
// of its own: inside a `Field` the field names it, and outside one it takes a `Label` with
// `for` and an `id` on the box, or an `aria-label`. A box that stands for a group of boxes
// is `indeterminate` while only some of them are on. An error outside a field is shown with
// `aria-invalid`.
export const Check = function Check({
  className,
  color,
  ...props
}: PropsForCheck) {
  return (
    <PrimitiveCheck.Root
      data-slot="check"
      className={classNames(variantsForCheck({ color }), className)}
      {...props}>
      <PrimitiveCheck.Indicator
        data-slot="check-indicator"
        className="flex items-center justify-center">
        <IconCheck
          className="size-4 in-data-[indeterminate]:hidden"
          strokeWidth={2}
        />
        {/* The dash of the indeterminate box: a pill in the current color. */}
        <span className="hidden h-0.5 w-2.5 rounded-full bg-current in-data-[indeterminate]:block" />
      </PrimitiveCheck.Indicator>
    </PrimitiveCheck.Root>
  );
};
