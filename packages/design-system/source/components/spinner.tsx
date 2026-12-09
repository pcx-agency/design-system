import type { SVGProps } from "react";

import { classNames } from "../class-names.ts";

export type SpinnerProps = Omit<
  SVGProps<SVGSVGElement>,
  "children" | "className" | "role"
> & {
  // What a screen reader hears, "Loading" by default. An empty label hides the spinner from a
  // screen reader, for a spinner beside words that already say what is under way.
  label?: string;
  // Classes from outside win over the spinner's own. A `size-*` class sets its size.
  className?: string;
};

// The look of the spinner: a smooth turn each second. With reduced motion it does not turn. It
// sets no size class: its width and height are 16 pixels, so a `size-*` class from the caller,
// or the size a button gives the marks inside it, sets its size, as for a mark.
const spinnerClasses = "shrink-0 animate-spin motion-reduce:animate-none";

// With reduced motion the arc stands still at the top of the ring, and its strength rises and
// falls slowly over the track, so the spinner still says that something is under way, calmly.
const classesForArc = "motion-reduce:animate-pulse";

// A ring that turns while something is under way: a full ring as a quiet track, at a quarter
// of the strength of the words, and a strong arc of a third of the circle that turns on it. So
// it reads as one whole shape at work, never as a broken circle. Both are one heavy line with
// round ends, in the color of the words around it, and the line grows with the ring, as the
// line of a mark does. It is `role="status"` with its label, so a screen reader hears
// "Loading". Inside a button that already says "Saving" in words, pass `label=""`: the spinner
// is then hidden from a screen reader, which hears the words once.
export const Spinner = function Spinner({
  label = "Loading",
  className,
  ...props
}: SpinnerProps) {
  const isNamed = label !== "";
  return (
    <svg
      data-slot="spinner"
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      role={isNamed ? "status" : undefined}
      aria-label={isNamed ? label : undefined}
      aria-hidden={isNamed ? undefined : true}
      className={classNames(spinnerClasses, className)}
      {...props}>
      <circle cx={8} cy={8} r={5.75} opacity={0.25} />
      <path className={classesForArc} d="M8 2.25a5.75 5.75 0 0 1 4.98 8.625" />
    </svg>
  );
};
