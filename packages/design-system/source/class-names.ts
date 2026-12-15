import { createCn } from "cn/config";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";

// Joins class names and lets a later class win over an earlier one that sets the same thing,
// so a component takes a class from outside over its own.
// The merge has to know the names of the design system. Without them it takes a text style
// such as text-small for a color, and drops it when a text color follows.
export const classNames = createCn({
  extend: {
    theme: {
      "text": typography.styles.map((style) => style.key),
      "font-weight": typography.weights.map((weight) => weight.key),
      "radius": layout.radii.map((radius) => radius.key),
      "spacing": layout.frame.measures.map((measure) => `frame-${measure.key}`),
    },
    // A time of motion and the room of the focus outline are named, such as duration-motion
    // and outline-offset-focus, so the merge has to know what each of them sets. A nested
    // corner, such as rounded-control-in-2, is a corner too, so it wins over the corner before it.
    classGroups: {
      "rounded": [
        {
          rounded: [
            (value: string) =>
              /^(?:control|field)-in-\d+(?:\.\d+)?$/.test(value),
          ],
        },
      ],
      "duration": [{ duration: Object.keys(layout.durations) }],
      "outline-offset": [
        {
          "outline-offset": [
            "focus",
            ...Object.keys(layout.focus.insets).map((key) => `focus-in-${key}`),
          ],
        },
      ],
    },
  },
});

// The props of a primitive with its class as plain text, so a part can merge its own classes
// with the ones from outside. Classes from outside win over the part's own.
export type ClassNamed<Props> = Omit<Props, "className"> & {
  className?: string;
};
