import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// The look of a field a person types in, as classes. A multi-line input, a select and a group
// around an input take them too, so every field has one line, one corner and one height.
//
// At rest the line is the role `field-line`: Slate, the color of quiet lines, so a field stands
// apart from the frame of the page, which is purple. A test holds it to three to one against
// the ground in both themes, which a field needs to be found. A status changes the line to
// its ink: an error through the `data-invalid` that Base UI sets where a field marks the
// input, or the `aria-invalid` a caller outside a field sets, and a warning or a success
// through the `data-status` of the field around it.
//
// The focus outline is the button's, and it stands outside the line, so a status stays in
// sight while the field has the focus. Its color is named at all times, and only its line
// waits for the focus, so the outline never fades in from the ink.
//
// It has one size, at the height of the default button, so a field and a button stand on one
// line. A project that needs a smaller or a larger field draws it on top of this one, with
// classes of its own, which win in the merge. On a touch screen the letters are never under 16
// pixels: under that, a phone zooms the page when the field is pressed. A project that draws a
// smaller field keeps that size on a touch screen, with `pointer-coarse:text-body`.
//
// A search field draws no mark of the browser's own. Only some browsers draw one, so a field
// would look different from one browser to the next, and a group around the field brings its
// own button to clear it.
export const inputVariants = cva(
  "h-10 w-full min-w-0 rounded-control border border-field-line bg-transparent px-4 text-body text-ink transition-colors duration-motion outline-focus placeholder:text-muted-ink focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-error-ink data-invalid:border-error-ink in-data-[status=success]:border-success-ink in-data-[status=warning]:border-warning-ink data-disabled:pointer-events-none data-disabled:opacity-50 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
);

// The `size` of HTML, a width in characters, is left out: a width comes from a class.
export type InputProps = Omit<InputPrimitive.Props, "className" | "size"> & {
  // Classes from outside win over the input's own.
  className?: string;
};

// An input on Base UI, for one line of text. It needs a label: inside a `Field` it takes the
// label, the description and the message of the field by itself, and outside one it takes a `Label`
// with `for`, or an `aria-label`. An error outside a field is shown with `aria-invalid`.
// The `type` says what is typed, so a phone shows the right keyboard.
export const Input = function Input({ className, ...props }: InputProps) {
  return (
    <InputPrimitive
      data-slot="input"
      className={classNames(inputVariants(), className)}
      {...props}
    />
  );
};
