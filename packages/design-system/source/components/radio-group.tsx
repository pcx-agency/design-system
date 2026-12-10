import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// The look of a radio group, as classes. The group lays its items in a column with 12 pixels
// between them, or in a row when it is horizontal.
//
// A color gives the items four values, each one a role: the fill, that fill under the pointer,
// the dot on the fill, and the ink, which draws the line. They are the button's, under the names
// of the radio. The group sets them and its items inherit them.
export const radioGroupVariants = cva("flex gap-3", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row flex-wrap",
    },
    color: {
      "deep-tech-purple":
        "[--radio-fill:var(--role-deep-tech-purple-fill)] [--radio-fill-ink:var(--role-deep-tech-purple-fill-ink)] [--radio-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--radio-ink:var(--role-deep-tech-purple-ink)]",
      "electric-blue":
        "[--radio-fill:var(--role-electric-blue-fill)] [--radio-fill-ink:var(--role-electric-blue-fill-ink)] [--radio-fill-strong:var(--role-electric-blue-fill-strong)] [--radio-ink:var(--role-electric-blue-ink)]",
      "digital-pink":
        "[--radio-fill:var(--role-digital-pink-fill)] [--radio-fill-ink:var(--role-digital-pink-fill-ink)] [--radio-fill-strong:var(--role-digital-pink-fill-strong)] [--radio-ink:var(--role-digital-pink-ink)]",
      "innovation-yellow":
        "[--radio-fill:var(--role-innovation-yellow-fill)] [--radio-fill-ink:var(--role-innovation-yellow-fill-ink)] [--radio-fill-strong:var(--role-innovation-yellow-fill-strong)] [--radio-ink:var(--role-innovation-yellow-ink)]",
      // The ink of the theme: light in the dark theme, dark in the light one.
      "ink":
        "[--radio-fill:var(--role-ink)] [--radio-fill-ink:var(--role-ground)] [--radio-fill-strong:var(--role-ink-strong)] [--radio-ink:var(--role-ink)]",
      // The two inks that stay the same in every theme, for a group on a color field.
      "dark-ink":
        "[--radio-fill:var(--role-dark-ink)] [--radio-fill-ink:var(--role-light-ink)] [--radio-fill-strong:var(--role-dark-ink-strong)] [--radio-ink:var(--role-dark-ink)]",
      "light-ink":
        "[--radio-fill:var(--role-light-ink)] [--radio-fill-ink:var(--role-dark-ink)] [--radio-fill-strong:var(--role-light-ink-strong)] [--radio-ink:var(--role-light-ink)]",
    },
  },
  defaultVariants: {
    color: "electric-blue",
    orientation: "vertical",
  },
});

export type RadioGroupProps = Omit<
  RadioGroupPrimitive.Props,
  "className" | "color" | "orientation"
> &
  VariantProps<typeof radioGroupVariants> & {
    // Classes from outside win over the group's own.
    className?: string;
  };

// A group of radios on Base UI, for one choice out of a few. It needs a name: a caller gives it
// an `aria-label`, or puts it in a field that names it. ARIA has no `aria-invalid` on a radio,
// so a caller who stands outside a field sets `aria-invalid` on the group, and each item takes
// the error theme from it. A group is a column by default and a
// row when `orientation="horizontal"`. Its `color` goes to every item. Each item is named by
// its own `Label` with `for`.
export const RadioGroup = function RadioGroup({
  className,
  color,
  orientation,
  ...props
}: RadioGroupProps) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      aria-orientation={orientation ?? "vertical"}
      className={classNames(
        radioGroupVariants({ color, orientation }),
        className,
      )}
      {...props}
    />
  );
};

// The look of an item. The line off is the ink of its color at full strength, so the item
// follows its color, and under the pointer the ground takes that ink at 10 percent. An item that is
// chosen is its fill with a line in the ink of its color.
//
// In an error the item takes the error theme whole, chosen or not: it sets the four values of
// the group again, to the roles of an error, so its line, its fill and its dot all follow, and
// no part of it keeps its own color. The error comes from `aria-invalid` on the group, or from
// the `data-invalid` that a field sets on the item. The line of every state is named. The
// outline and the touch target are the button's.
//
// On a line of words the item stands on the middle of the line, as the check box does, so it
// never jumps as it is chosen.
export const radioItemClasses =
  "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2 inline-flex size-5 shrink-0 align-middle items-center justify-center rounded-full border transition-colors duration-motion select-none focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-3 outline-focus data-disabled:pointer-events-none data-disabled:opacity-50 data-invalid:[--radio-fill:var(--role-error-fill)] data-invalid:[--radio-fill-ink:var(--role-error-fill-ink)] data-invalid:[--radio-fill-strong:var(--role-error-fill-strong)] data-invalid:[--radio-ink:var(--role-error-ink)] in-aria-invalid:[--radio-fill:var(--role-error-fill)] in-aria-invalid:[--radio-fill-ink:var(--role-error-fill-ink)] in-aria-invalid:[--radio-fill-strong:var(--role-error-fill-strong)] in-aria-invalid:[--radio-ink:var(--role-error-ink)] data-unchecked:border-(color:--radio-ink) data-unchecked:bg-transparent data-unchecked:hover:border-(color:--radio-ink) data-unchecked:hover:bg-(color:--radio-ink)/10 data-checked:border-(color:--radio-ink) data-checked:bg-(color:--radio-fill) data-checked:hover:border-(color:--radio-ink) data-checked:hover:bg-(color:--radio-fill-strong)";

export type RadioGroupItemProps = Omit<
  RadioPrimitive.Root.Props,
  "className"
> & {
  // Classes from outside win over the item's own.
  className?: string;
};

// One radio of a group, a circle of 20 pixels. It is the circle alone and has no label of its
// own: pair it with a `Label` whose `for` is the `id` of the item. Its `value` is what the
// group holds when the item is chosen.
export const RadioGroupItem = function RadioGroupItem({
  className,
  ...props
}: RadioGroupItemProps) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={classNames(radioItemClasses, className)}
      {...props}>
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center">
        <span className="block size-2 rounded-full bg-(color:--radio-fill-ink)" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
};
