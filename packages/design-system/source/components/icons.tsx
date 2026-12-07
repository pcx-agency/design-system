import type { SVGProps } from "react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

// The two small marks the components need, drawn here so the package doesn't choose an icon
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
