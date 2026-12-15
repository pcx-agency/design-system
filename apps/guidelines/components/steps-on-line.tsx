import type { ReactNode } from "react";

type PropsForStepsOnLine = {
  // What the steps are, for a screen reader.
  label: string;
  children: ReactNode;
};

// Steps in their order, each a point on one dashed line that joins them, with no box around
// any of them: the order is in the line, never in a number.
export const StepsOnLine = function StepsOnLine({
  label,
  children,
}: PropsForStepsOnLine) {
  return <ol aria-label={label}>{children}</ol>;
};

type PropsForStepOnLine = {
  title: string;
  // The level of the name, under the heading that holds the steps.
  level?: 3 | 4;
  text?: ReactNode;
  // What the step shows under its words, such as a block of code.
  children?: ReactNode;
};

// One step: a point on the line, its name beside it on the middle line of its words, a sentence,
// and what the step shows.
export const StepOnLine = function StepOnLine({
  title,
  level = 3,
  text,
  children,
}: PropsForStepOnLine) {
  const Heading = level === 4 ? "h4" : "h3";
  return (
    <li className="relative grid grid-cols-[24px_minmax(0,2fr)] items-center gap-x-4 pb-12 before:absolute before:top-7 before:bottom-0 before:left-3 before:border-l before:border-dashed before:border-line last:pb-0 last:before:hidden">
      <i
        className="point flex-none justify-self-center text-highlight"
        aria-hidden="true"
      />
      <Heading className="text-heading text-ink">{title}</Heading>
      {text ? (
        <p className="col-start-2 mt-1.5 text-reading text-pretty text-muted-ink">
          {text}
        </p>
      ) : null}
      {children ? (
        <div className="col-start-2 mt-6 min-w-0">{children}</div>
      ) : null}
    </li>
  );
};
