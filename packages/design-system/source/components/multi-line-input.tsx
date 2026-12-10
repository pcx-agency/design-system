import { Input as InputPrimitive } from "@base-ui/react/input";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { inputVariants } from "./input.tsx";

// What a multi-line input changes in the look of an input: it has no set height. It starts at
// a few lines, grows with its text where the browser can do that, and a person can drag it
// taller. The room above the first line is the input's, so the two start their letters at one
// height.
const multiLineInputOwn =
  "block h-auto min-h-24 field-sizing-content resize-y py-1.5";

export type MultiLineInputProps = Omit<
  ComponentProps<"textarea">,
  "className"
> & {
  // Classes from outside win over the multi-line input's own.
  className?: string;
  // Called with the new text at each change, as the input's is.
  onValueChange?: InputPrimitive.Props["onValueChange"];
};

// A multi-line input on Base UI, for more than one line of text. It has one size, as every
// field does: a project that needs another builds it on top of this part, with classes of its
// own. It is the control of Base UI drawn as the element of HTML for many lines, so inside a
// `Field` it takes the label, the description and the message of the field by itself, as an
// input does. Outside a field it needs a `Label` with `for`, or an `aria-label`.
//
// The ID, the name, the value, the state of being disabled and the ref go to the control, which
// joins them with the field's: a caller's ID then stays the one the label points to. The rest
// are attributes of the element.
export const MultiLineInput = function MultiLineInput({
  className,
  id,
  name,
  value,
  defaultValue,
  disabled,
  onValueChange,
  ref,
  ...props
}: MultiLineInputProps) {
  return (
    <InputPrimitive
      data-slot="multi-line-input"
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={onValueChange}
      ref={ref}
      render={<textarea {...props} />}
      className={classNames(inputVariants(), multiLineInputOwn, className)}
    />
  );
};
