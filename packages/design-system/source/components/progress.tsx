import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// A color gives the progress two values: the ink, which draws the indicator, and the empty part
// of the track. The ink of every color is held to AA against the ground, so the indicator is
// found on any ground, in both themes. The empty part is quiet, so the indicator reaches three
// to one against it, in both themes and in every color: where the two meet is the value, and a
// person must see it. The empty part needs no three to one against the ground, because the
// indicator, not the empty part, shows how far the work is. A color of the theme stands on the
// ground of the theme, and takes the quiet line of the system. An ink that stays the same in
// every theme stands on a field of its own, where a role of the theme can be lost, so it draws
// the empty part from itself, as a wash of a fifth.
//
// These are the two values of the Slider's colors, written again here: the Slider exports its
// variants with its own names for them (`--slider-ink`, `--slider-track`) and with the look of
// its error, which a progress has no use for. A shared table of colors would serve both.
export const progressVariants = cva("", {
  variants: {
    color: {
      "deep-tech-purple":
        "[--progress-ink:var(--role-deep-tech-purple-ink)] [--progress-track:var(--role-line)]",
      "electric-blue":
        "[--progress-ink:var(--role-electric-blue-ink)] [--progress-track:var(--role-line)]",
      "digital-pink":
        "[--progress-ink:var(--role-digital-pink-ink)] [--progress-track:var(--role-line)]",
      "innovation-yellow":
        "[--progress-ink:var(--role-innovation-yellow-ink)] [--progress-track:var(--role-line)]",
      // The ink of the theme: light in the dark theme, dark in the light one.
      "ink":
        "[--progress-ink:var(--role-ink)] [--progress-track:var(--role-line)]",
      // The two inks that stay the same in every theme, for a progress on a color field.
      "dark-ink":
        "[--progress-ink:var(--role-dark-ink)] [--progress-track:color-mix(in_srgb,var(--role-dark-ink)_20%,transparent)]",
      "light-ink":
        "[--progress-ink:var(--role-light-ink)] [--progress-track:color-mix(in_srgb,var(--role-light-ink)_20%,transparent)]",
    },
  },
  defaultVariants: {
    color: "electric-blue",
  },
});

export type ProgressProps = Omit<
  ProgressPrimitive.Root.Props,
  "className" | "color"
> &
  VariantProps<typeof progressVariants> & {
    // Classes from outside win over the progress's own.
    className?: string;
  };

// A line that shows how far a task has come. Its children stand above the track, in this
// order: a `ProgressLabel` at the start and a `ProgressValue` at the end. The value is a number
// from the least to the most (zero to one hundred by default), or `null` where no one knows
// how far the work is, and the part then draws a block that slides along the track, and stands
// still in its middle with reduced motion. A progress with no `ProgressLabel` has no name, so
// a caller must give it an `aria-label`. A screen reader is not told as the value changes:
// Base UI draws no live region, and a person reads the value by moving to the bar. Where the
// change must be heard, say it in a status of its own, such as the end of an upload.
export const Progress = function Progress({
  className,
  color,
  children,
  ...props
}: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={classNames(
        progressVariants({ color }),
        "flex w-full flex-wrap items-baseline gap-2",
        className,
      )}
      {...props}>
      {children}
      <ProgressPrimitive.Track
        data-slot="progress-track"
        className="relative h-1 w-full overflow-hidden rounded-pill bg-(color:--progress-track)">
        {/* Base UI gives an unknown value no width, so the block is drawn here: a third of the
            track, which `animate-progress` slides from the start to the end. With reduced
            motion it stands still, one third in, which is the middle of the track. The width of
            a known value moves over 140 milliseconds, and with reduced motion it jumps. */}
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="h-full rounded-pill bg-(color:--progress-ink) transition-[width] duration-motion data-indeterminate:w-1/3 data-indeterminate:animate-progress motion-reduce:transition-none motion-reduce:data-indeterminate:translate-x-full motion-reduce:data-indeterminate:animate-none"
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
};

export type PropsForProgressLabel = Omit<
  ProgressPrimitive.Label.Props,
  "className"
> & {
  // Classes from outside win over the label's own.
  className?: string;
};

// The name of the progress, at the start of the line above the track. Base UI ties it to the
// bar, so a screen reader says it as the name. Put it inside the `Progress`, before the value.
export const ProgressLabel = function ProgressLabel({
  className,
  ...props
}: PropsForProgressLabel) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={classNames("text-small font-semi-bold text-ink", className)}
      {...props}
    />
  );
};

export type ProgressValueProps = Omit<
  ProgressPrimitive.Value.Props,
  "className"
> & {
  // Classes from outside win over the value's own.
  className?: string;
};

// The value as text, at the end of the line above the track: a percent, or what `format` and
// the children make of it. Base UI hides it from a screen reader, which reads the same number
// from the bar, so it is never said twice. It draws nothing while the value is unknown: the
// function of the children is called only for a known value, so no caller shows the word Base UI
// hands it for an unknown one.
export const ProgressValue = function ProgressValue({
  className,
  children,
  ...props
}: ProgressValueProps) {
  const whileKnown =
    typeof children === "function"
      ? (formatted: string | null, value: number | null) =>
          value === null ? null : children(formatted, value)
      : children;
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={classNames(
        "ms-auto text-small text-muted-ink tabular-nums",
        className,
      )}
      {...props}>
      {whileKnown}
    </ProgressPrimitive.Value>
  );
};
