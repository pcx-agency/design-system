import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

// The look of a label, as classes. The label a field draws for itself takes them too. Inside
// something that is disabled, the label dims with it and takes no press.
export const classesForLabel =
  "text-small font-semi-bold text-ink select-none in-data-disabled:pointer-events-none in-data-disabled:opacity-50";

export type PropsForLabel = Omit<
  ComponentProps<"label">,
  "className" | "htmlFor"
> & {
  // The `id` of the control this label names. It is the `for` of HTML under its own name:
  // React has another name for it, and nobody who uses the design system types that one.
  for: string;
  // Classes from outside win over the label's own.
  className?: string;
};

// A label for a control that stands outside a `Field`. It must name its control: `for` takes
// the `id` of the control, so a press on the label reaches the control and a screen reader
// reads the two together. Inside a `Field`, the field draws the label itself.
export const Label = function Label({
  className,
  for: control,
  ...props
}: PropsForLabel) {
  return (
    <label
      data-slot="label"
      htmlFor={control}
      className={classNames(classesForLabel, className)}
      {...props}
    />
  );
};
