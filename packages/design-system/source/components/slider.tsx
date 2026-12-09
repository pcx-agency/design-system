"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// A color gives the slider four values: the fill inside the thumb, that fill under the pointer
// and while the thumb is dragged, the ink, which draws the line of the thumb and the filled part
// of the track, and the empty part of the track. The ink of every color is held to AA against
// the ground, so the thumb and the filled part are found on any ground, in both themes. The
// first three are the button's roles, so a slider and a button of one color stand in one fill.
//
// The empty part of the track is quiet, so the filled part reaches three to one against it, in
// both themes and in every color: where the two meet is the value, and a person must see it.
// The empty part needs no three to one against the ground, because the thumb shows the value
// and how far it can go. A color of the theme stands on the ground of the theme, and takes the
// quiet line of the system. An ink that stays the same in every theme stands on a field of its
// own, where a role of the theme can be lost, so it draws the empty part from itself, as a wash
// of a fifth.
//
// In an error the value turns to the error color: the filled part, the line of the thumb, its
// fill and its fill under the pointer take the roles of an error. The empty part stays the
// quiet line it is at rest. The owner's rule of 2026-12-07: a red filled part over a red track
// is poor, so the track never takes the error color, and the filled part reads against it, at
// three to one or more, as it does at rest.
//
// The look answers `data-invalid` on the root, which Base UI sets where a field marks the
// slider. Outside a field a caller sets `aria-invalid` on the slider, as on any control, and
// the slider turns it into `data-invalid` on the root and `aria-invalid` on the input of
// every thumb: the root is a group, where a screen reader never says it.
export const sliderVariants = cva(
  "data-invalid:[--slider-fill:var(--role-error-fill)] data-invalid:[--slider-fill-strong:var(--role-error-fill-strong)] data-invalid:[--slider-ink:var(--role-error-ink)]",
  {
    variants: {
      color: {
        "deep-tech-purple":
          "[--slider-fill:var(--role-deep-tech-purple-fill)] [--slider-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--slider-ink:var(--role-deep-tech-purple-ink)] [--slider-track:var(--role-line)]",
        "electric-blue":
          "[--slider-fill:var(--role-electric-blue-fill)] [--slider-fill-strong:var(--role-electric-blue-fill-strong)] [--slider-ink:var(--role-electric-blue-ink)] [--slider-track:var(--role-line)]",
        "digital-pink":
          "[--slider-fill:var(--role-digital-pink-fill)] [--slider-fill-strong:var(--role-digital-pink-fill-strong)] [--slider-ink:var(--role-digital-pink-ink)] [--slider-track:var(--role-line)]",
        "innovation-yellow":
          "[--slider-fill:var(--role-innovation-yellow-fill)] [--slider-fill-strong:var(--role-innovation-yellow-fill-strong)] [--slider-ink:var(--role-innovation-yellow-ink)] [--slider-track:var(--role-line)]",
        // The ink of the theme: light in the dark theme, dark in the light one.
        "ink":
          "[--slider-fill:var(--role-ink)] [--slider-fill-strong:var(--role-ink-strong)] [--slider-ink:var(--role-ink)] [--slider-track:var(--role-line)]",
        // The two inks that stay the same in every theme, for a slider on a color field. The
        // empty part of their track is a wash of the ink itself, so it follows the field.
        "dark-ink":
          "[--slider-fill:var(--role-dark-ink)] [--slider-fill-strong:var(--role-dark-ink-strong)] [--slider-ink:var(--role-dark-ink)] [--slider-track:color-mix(in_srgb,var(--role-dark-ink)_20%,transparent)]",
        "light-ink":
          "[--slider-fill:var(--role-light-ink)] [--slider-fill-strong:var(--role-light-ink-strong)] [--slider-ink:var(--role-light-ink)] [--slider-track:color-mix(in_srgb,var(--role-light-ink)_20%,transparent)]",
      },
    },
    defaultVariants: {
      color: "electric-blue",
    },
  },
);

type SliderValue = number | readonly number[];

// Base UI gives a thumb no prop that reaches its input but the name and the description, so
// the mark of an error is written on the input itself, and taken off when the error ends. A
// function can't be handed to Base UI from the server, which is why this file is a client
// module.
const flagInvalid = function flagInvalid(input: HTMLInputElement | null) {
  input?.setAttribute("aria-invalid", "true");
  return function unflag() {
    input?.removeAttribute("aria-invalid");
  };
};

export type SliderProps<Value extends SliderValue = SliderValue> = Omit<
  SliderPrimitive.Root.Props<Value>,
  "className" | "color"
> &
  VariantProps<typeof sliderVariants> & {
    // Classes from outside win over the slider's own.
    className?: string;
    // What a screen reader says for each thumb, such as "Volume". One text for a slider with
    // one thumb, and one text for each thumb of a range, in order, such as "Lowest price"
    // and "Highest price". Inside a `Field`, the label of the field names the thumb through
    // Base UI, and a name given here would override it, so leave it out there. Outside a
    // field a caller must give it: a thumb with no name is read as only a number.
    accessibleNames?: string | readonly string[];
  };

// A slider on Base UI, for a number or a range of numbers on a scale. It draws as many thumbs
// as its value holds: a number gives one, and a list of two numbers gives a range. It stands
// across the width of its container, and when it is vertical it stands as high as its
// container, so the container needs a height. Outside a `Field` a caller must not forget
// `accessibleNames`: every thumb needs a name for a screen reader. A range should also name
// its group, with an `aria-label` on the slider. Show the value beside the slider, because
// the thumb says it only to a screen reader. An error outside a field is set with
// `aria-invalid`, and the words that say what is wrong are tied to it with
// `aria-describedby`. Both reach the input of every thumb, which is what a person moves.
//
// The track is 4 pixels thick, and its empty part is a quiet line, against which the filled
// part stands out clearly. The thumb is a circle of 20 pixels with a hairline in the ink of its
// color, and it takes the strong fill under the pointer and while it is dragged. It shows the focus
// outline of the button, and on a touch screen it takes a press within 44 pixels each way.
export const Slider = function Slider<Value extends SliderValue = SliderValue>({
  className,
  color,
  accessibleNames,
  defaultValue,
  value,
  min = 0,
  max = 100,
  "aria-invalid": invalid,
  "aria-describedby": descriptions,
  ...props
}: SliderProps<Value>) {
  // Any value but false says the value is wrong, "grammar" and "spelling" too.
  const isInvalid =
    invalid !== undefined && invalid !== false && invalid !== "false";
  const current = value ?? defaultValue;
  const count = Array.isArray(current) ? current.length : 1;
  const names =
    typeof accessibleNames === "string" ? [accessibleNames] : accessibleNames;
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={classNames(
        sliderVariants({ color }),
        "data-disabled:pointer-events-none data-disabled:opacity-50 data-[orientation=horizontal]:h-5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-5",
        className,
      )}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      // The mark is set only when the slider itself is told it is wrong. Inside a field,
      // Base UI sets it from the field, and a key with no value here would wipe that mark.
      {...(isInvalid ? { "data-invalid": "" } : {})}
      {...props}>
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex touch-none items-center justify-center select-none data-[orientation=horizontal]:h-5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-5 data-[orientation=vertical]:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-pill bg-(color:--slider-track) select-none data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1">
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-(color:--slider-ink) select-none data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
          />
        </SliderPrimitive.Track>
        {/* The touch target is the button's, an unseen box centered on the thumb, but without
            `relative`: Base UI places the thumb with `position: absolute` in its own style,
            which wins over a class and already holds the box. */}
        {Array.from({ length: count }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            aria-label={names?.[index]}
            aria-describedby={descriptions}
            inputRef={isInvalid ? flagInvalid : undefined}
            className="block size-5 shrink-0 rounded-full border border-(color:--slider-ink) bg-(color:--slider-fill) outline-focus transition-colors duration-140 select-none hover:bg-(color:--slider-fill-strong) has-focus-visible:outline-(length:--line-strong) has-focus-visible:outline-offset-3 data-dragging:bg-(color:--slider-fill-strong) pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
};
