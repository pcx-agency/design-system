import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { IconChevron } from "./icons.tsx";
import { inputVariants } from "./input.tsx";

// What a native select adds to the look of a field: the browser's own arrow is gone, and the
// room at the end is the room of the chevron, which the wrapper draws. A chevron carries air
// inside its own box, so it stands one unit of space nearer the edge than the letters start
// from it, as in a button: 12 pixels. The letters stop at least 8 pixels short of it.
//
// A select is pressed like a button, so its letters take the weight of a button, semi-bold, as
// the trigger of the Select does. The size and the spacing of the letters stay the field's.
//
// While the first row with no value is the chosen one, it asks for a choice, so its words take
// the muted ink, as the placeholder of the Select does, and read as no value yet. A chosen value
// is back in the ink at once. The rows of the open list keep their own ink.
const nativeSelectOwn =
  "block cursor-pointer appearance-none truncate pr-10 font-semi-bold has-[option[value='']:checked]:text-muted-ink";

// Where the chevron stands at the end, which matches the end padding of the trigger of the
// select. The wrapper has no line of its own, so the chevron also keeps the width of the line
// of the select away from the edge, and stands where the trigger's does.
const chevronEnd = "right-3";

// The `size` of HTML, a width in characters, is left out: a width comes from a class.
export type NativeSelectProps = Omit<
  ComponentProps<"select">,
  "className" | "size"
> & {
  // Classes from outside win over the wrapper's own. They reach the wrapper, not the
  // `select`, which always fills it, so a narrowed select keeps its chevron at its end.
  className?: string;
  // Called with the new value at each change, as the input's is.
  onValueChange?: InputPrimitive.Props["onValueChange"];
};

// The browser's own select in the look of a field, for a long list on a phone, where the
// system picker is the best one, and for a form that must work before scripts load. It is
// the control of Base UI drawn as a `select`, so inside a `Field` it takes the label, the
// description and the message of the field by itself, as an input does. Outside a field it
// needs a `Label` with `for`, or an `aria-label`. An error outside a field is shown with
// `aria-invalid`. A width goes in `className`, which sets the width of the wrapper. Its rows
// are `NativeSelectOption`, so the list reads in both themes.
//
// The ID, the name, the value, the state of being disabled and the ref go to the control, which
// joins them with the field's: a caller's ID then stays the one the label points to. The rest,
// the rows among them, are attributes of the `select`.
export const NativeSelect = function NativeSelect({
  className,
  id,
  name,
  value,
  defaultValue,
  disabled,
  onValueChange,
  ref,
  ...props
}: NativeSelectProps) {
  return (
    <div
      data-slot="native-select-wrapper"
      className={classNames("group/native-select relative w-full", className)}>
      <InputPrimitive
        data-slot="native-select"
        id={id}
        name={name}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        onValueChange={onValueChange}
        ref={ref}
        render={<select {...props} />}
        className={classNames(inputVariants(), nativeSelectOwn)}
      />
      <span
        data-slot="native-select-icon"
        className={classNames(
          "pointer-events-none absolute inset-y-0 mr-px flex items-center text-muted-ink group-has-disabled/native-select:opacity-50",
          chevronEnd,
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
