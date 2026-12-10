import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

import { toggleVariants } from "./toggle-classes.ts";

export type ToggleProps = Omit<TogglePrimitive.Props, "className" | "color"> &
  VariantProps<typeof toggleVariants> & {
    // Classes from outside win over the toggle's own.
    className?: string;
  };

// A button with two states, on and off, on Base UI. Base UI marks the one that is on with
// `data-pressed`, and the toggle shows it as its fill. A toggle with only an icon needs an
// `aria-label`, because nothing else names it. An icon beside text takes
// `data-icon="inline-start"` or `data-icon="inline-end"`.
export const Toggle = function Toggle({
  className,
  color,
  variant,
  size,
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={classNames(
        toggleVariants({ color, variant, size }),
        className,
      )}
      {...props}
    />
  );
};
