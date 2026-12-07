import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// The look of a separator, as classes. The hairline is as thick as the hairline token.
//
// A dash is the `dash-top` utility for a horizontal separator and `dash-left` for a vertical
// one, from the devices of the design system: a repeating background, never a dashed border, so
// the dashes are the same length in every browser. Every dashed line takes the strong line, and
// it reads lighter because half of each dash is air.
export const separatorVariants = cva("shrink-0 self-stretch", {
  variants: {
    orientation: {
      horizontal: "h-(--line-hairline) w-full",
      vertical: "h-auto w-(--line-hairline)",
    },
    variant: {
      line: "bg-line",
      strong: "bg-strong-line",
      dash: "",
    },
  },
  compoundVariants: [
    { orientation: "horizontal", variant: "dash", className: "dash-top" },
    { orientation: "vertical", variant: "dash", className: "dash-left" },
  ],
  defaultVariants: {
    orientation: "horizontal",
    variant: "line",
  },
});

export type SeparatorProps = Omit<SeparatorPrimitive.Props, "className"> &
  Pick<VariantProps<typeof separatorVariants>, "variant"> & {
    // Classes from outside win over the separator's own.
    className?: string;
  };

// A line between two things, on Base UI. It has no margin: the parent sets the space around
// it, so a list puts it between its items and never above the first or below the last. A
// vertical separator takes the height of the row it stands in, so the row must be a flex or a
// grid container.
export const Separator = function Separator({
  className,
  orientation = "horizontal",
  variant,
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={classNames(
        separatorVariants({ orientation, variant }),
        className,
      )}
      {...props}
    />
  );
};
