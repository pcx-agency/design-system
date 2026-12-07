import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { inputVariants } from "./input.tsx";

// What a multi-line input changes in the look of an input: it has no set height. It starts at
// a few lines, grows with its text where the browser can do that, and a person can drag it
// taller. The room above the first line is the input's, so the two start their letters at one
// height.
const multiLineInputVariants = cva(
  "block h-auto field-sizing-content resize-y",
  {
    variants: {
      size: {
        small: "min-h-20 py-1.5",
        default: "min-h-24 py-1.5",
        large: "min-h-28 py-2.5",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export type MultiLineInputProps = Omit<
  ComponentProps<"textarea">,
  "className"
> &
  VariantProps<typeof multiLineInputVariants> & {
    // Classes from outside win over the multi-line input's own.
    className?: string;
  };

// A multi-line input on Base UI, for more than one line of text. It is the control of Base UI
// drawn as the element of HTML for many lines, so inside a `Field` it takes the label, the hint
// and the message of the field by itself, as an input does. Outside a field it needs a `Label`
// with `for`, or an `aria-label`.
export const MultiLineInput = function MultiLineInput({
  className,
  size,
  ...props
}: MultiLineInputProps) {
  return (
    <InputPrimitive
      data-slot="multi-line-input"
      render={<textarea {...props} />}
      className={classNames(
        inputVariants({ size }),
        multiLineInputVariants({ size }),
        className,
      )}
    />
  );
};
