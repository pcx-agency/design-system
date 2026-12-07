import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { IconChevron } from "./icons.tsx";
import { inputVariants } from "./input.tsx";

// What a native select adds to the look of a field: the browser's own arrow is gone, and the
// room at the end is the room of the chevron, which the wrapper draws. A chevron carries air
// inside its own box, so it stands one unit of space nearer the edge than the letters start
// from it, as in a button: 8, 12 and 16 pixels at the three sizes. The letters stop at least
// 8 pixels short of it.
//
// A select is pressed like a button, so its letters take the weight of a button, semi-bold, at
// every size, as the trigger of the Select does. The size and the spacing of the letters stay
// the field's.
const nativeSelectVariants = cva(
  "block cursor-pointer appearance-none truncate font-semi-bold",
  {
    variants: {
      size: {
        small: "pr-8",
        default: "pr-10",
        large: "pr-11",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

// Where the chevron stands at the end of each size, which matches the end padding of the
// trigger of the select. The wrapper has no line of its own, so the chevron also keeps the
// width of the line of the select away from the edge, and stands where the trigger's does.
const chevronEnds = {
  small: "right-2",
  default: "right-3",
  large: "right-4",
} as const;

export type NativeSelectProps = Omit<
  ComponentProps<"select">,
  "className" | "size"
> &
  VariantProps<typeof nativeSelectVariants> & {
    // Classes from outside win over the wrapper's own. They reach the wrapper, not the
    // `select`, which always fills it, so a narrowed select keeps its chevron at its end.
    className?: string;
  };

// The browser's own select in the look of a field, for a long list on a phone, where the
// system picker is the best one, and for a form that must work before scripts load. It is
// the control of Base UI drawn as a `select`, so inside a `Field` it takes the label, the hint
// and the message of the field by itself, as an input does. Outside a field it needs a
// `Label` with `for`, or an `aria-label`. An error outside a field is shown with
// `aria-invalid`. A width goes in `className`, which sets the width of the wrapper. Its rows
// are `NativeSelectOption`, so the list reads in both themes.
export const NativeSelect = function NativeSelect({
  className,
  size,
  ...props
}: NativeSelectProps) {
  return (
    <div
      data-slot="native-select-wrapper"
      className={classNames("group/native-select relative w-full", className)}>
      <InputPrimitive
        data-slot="native-select"
        render={<select {...props} />}
        className={classNames(
          inputVariants({ size }),
          nativeSelectVariants({ size }),
        )}
      />
      <span
        data-slot="native-select-icon"
        className={classNames(
          "pointer-events-none absolute inset-y-0 mr-px flex items-center text-muted-ink group-has-disabled/native-select:opacity-50",
          chevronEnds[size ?? "default"],
        )}>
        <IconChevron className="size-4 rotate-90" />
      </span>
    </div>
  );
};

export type NativeSelectOptionProps = Omit<
  ComponentProps<"option">,
  "className"
> & {
  // Classes from outside win over the row's own.
  className?: string;
};

// One row of the browser's list. It takes the ground and the ink of the theme, so the list
// reads in the dark theme too.
export const NativeSelectOption = function NativeSelectOption({
  className,
  ...props
}: NativeSelectOptionProps) {
  return (
    <option
      data-slot="native-select-option"
      className={classNames("bg-ground text-ink", className)}
      {...props}
    />
  );
};

export type NativeSelectOptionGroupProps = Omit<
  ComponentProps<"optgroup">,
  "className"
> & {
  // Classes from outside win over the group's own.
  className?: string;
};

// A group of rows under one name. The name takes the same ground and ink.
export const NativeSelectOptionGroup = function NativeSelectOptionGroup({
  className,
  ...props
}: NativeSelectOptionGroupProps) {
  return (
    <optgroup
      data-slot="native-select-option-group"
      className={classNames("bg-ground text-ink", className)}
      {...props}
    />
  );
};
