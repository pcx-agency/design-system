import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { ratioFrom } from "./aspect-ratio-measures.ts";

export type AspectRatioProps = ComponentProps<"div"> & {
  // The width over the height, such as `4 / 3`. Sixteen by nine when it is not a number above
  // zero.
  ratio?: number;
};

// A box that holds its child at a ratio of width to height, with the CSS property
// `aspect-ratio`, set through the `style` of the element. No script measures anything. The box
// clips what is taller than itself, and its one child fills it, so the ratio holds whatever
// the child holds. The box needs a width, which it takes from its parent, and a height that
// nothing fixes: a class from outside that sets a height, or a parent that stretches the box,
// breaks the ratio. A picture inside brings its own `alt` text, and `object-cover` where it
// must fill the box. The box has no role and takes no key.
export const AspectRatio = function AspectRatio({
  ratio,
  className,
  style,
  ...props
}: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ ...style, aspectRatio: ratioFrom(ratio) }}
      className={classNames(
        "relative w-full overflow-hidden *:size-full",
        className,
      )}
      {...props}
    />
  );
};
