import type { SVGProps } from "react";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

// The small marks the components need, drawn here so the package doesn't choose an icon
// set before the owner does. Each one is a line in the current color, so it takes the color of
// the text around it. The mark is hidden from screen readers: the part that holds it says what
// it means. The size comes from the part, as a `size-*` class, and is 16 pixels by default.
const propsMark = {
  "width": 16,
  "height": 16,
  "viewBox": "0 0 16 16",
  "fill": "none",
  "stroke": "currentColor",
  "strokeWidth": 1.5,
  "strokeLinecap": "round",
  "strokeLinejoin": "round",
  "aria-hidden": true,
} as const;

// A check, for a choice that is on.
export const IconCheck = function IconCheck(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
};

// A chevron that points to the end, for a row that opens more.
export const IconChevron = function IconChevron(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
};

// A cross, for the button that closes a layer.
export const IconClose = function IconClose(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
};

// Three dots, for the steps that a row of links leaves out.
export const IconMore = function IconMore(props: IconProps) {
  return (
    <svg {...propsMark} strokeWidth={2} {...props}>
      <path d="M3 8h.01M8 8h.01M13 8h.01" />
    </svg>
  );
};

// The marks of a status are one circle with a sign inside, and the sign is what tells them
// apart, so a status never leans on color alone: a cross for an error, a mark of exclamation
// for a warning and a check for a success.

// A circle with a cross, for the message of an error.
export const IconError = function IconError(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="m5.75 5.75 4.5 4.5M10.25 5.75l-4.5 4.5" />
    </svg>
  );
};

// A circle with a mark of exclamation, for the message of a warning.
export const IconWarning = function IconWarning(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 5v3.5M8 11h.01" />
    </svg>
  );
};

// A circle with a check, for the message of a success.
export const IconSuccess = function IconSuccess(props: IconProps) {
  return (
    <svg {...propsMark} {...props}>
      <circle cx="8" cy="8" r="6.25" />
      <path d="M5.25 8.25 7.25 10.25 10.75 6" />
    </svg>
  );
};
