import { Switch as PrimitiveSwitch } from "@base-ui/react/switch";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// The look of a switch, as classes: a track of 40 by 24 pixels with a thumb of 16 inside, three
// pixels from the line on every side.
//
// A color gives the track four values, each one a role: its fill, that fill under the pointer,
// the thumb on the fill, and its ink. They are the button's, under the names of the switch.
//
// Off, the line and the thumb are the ink of its color at full strength, so the switch follows
// its color, and one in `light-ink` or `dark-ink` is found on the field it is made for. The
// ground is clear, and under the pointer it takes that ink at 10 percent while the line stays.
// On, the track is its fill with a line in the ink of its color, and the thumb is the ink of
// that fill. In an error the switch takes the error theme whole, on or off: its four values
// turn to the roles of an error, so the line, the fill, the fill under the pointer and the
// thumb all follow, and no part of the switch keeps its own color. The line of every state is
// named. The thumb slides in 140 milliseconds, and stays still for a person who asked for
// reduced motion.
//
// The outline and the touch target are the button's.
export const variantsForSwitch = cva(
  "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2 inline-flex h-6 w-10 shrink-0 items-center rounded-pill border p-0.75 transition-colors duration-motion select-none focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-3 outline-focus data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:[--switch-fill:var(--role-error-fill)] aria-invalid:[--switch-fill-ink:var(--role-error-fill-ink)] aria-invalid:[--switch-fill-strong:var(--role-error-fill-strong)] aria-invalid:[--switch-ink:var(--role-error-ink)] data-invalid:[--switch-fill:var(--role-error-fill)] data-invalid:[--switch-fill-ink:var(--role-error-fill-ink)] data-invalid:[--switch-fill-strong:var(--role-error-fill-strong)] data-invalid:[--switch-ink:var(--role-error-ink)] data-unchecked:border-(color:--switch-ink) data-unchecked:bg-transparent data-unchecked:hover:border-(color:--switch-ink) data-unchecked:hover:bg-(color:--switch-ink)/10 data-checked:border-(color:--switch-ink) data-checked:bg-(color:--switch-fill) data-checked:hover:border-(color:--switch-ink) data-checked:hover:bg-(color:--switch-fill-strong)",
  {
    variants: {
      color: {
        "deep-tech-purple":
          "[--switch-fill:var(--role-deep-tech-purple-fill)] [--switch-fill-ink:var(--role-deep-tech-purple-fill-ink)] [--switch-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--switch-ink:var(--role-deep-tech-purple-ink)]",
        "electric-blue":
          "[--switch-fill:var(--role-electric-blue-fill)] [--switch-fill-ink:var(--role-electric-blue-fill-ink)] [--switch-fill-strong:var(--role-electric-blue-fill-strong)] [--switch-ink:var(--role-electric-blue-ink)]",
        "digital-pink":
          "[--switch-fill:var(--role-digital-pink-fill)] [--switch-fill-ink:var(--role-digital-pink-fill-ink)] [--switch-fill-strong:var(--role-digital-pink-fill-strong)] [--switch-ink:var(--role-digital-pink-ink)]",
        "innovation-yellow":
          "[--switch-fill:var(--role-innovation-yellow-fill)] [--switch-fill-ink:var(--role-innovation-yellow-fill-ink)] [--switch-fill-strong:var(--role-innovation-yellow-fill-strong)] [--switch-ink:var(--role-innovation-yellow-ink)]",
        // The ink of the theme: light in the dark theme, dark in the light one.
        "ink":
          "[--switch-fill:var(--role-ink)] [--switch-fill-ink:var(--role-ground)] [--switch-fill-strong:var(--role-ink-strong)] [--switch-ink:var(--role-ink)]",
        // The two inks that stay the same in every theme, for a switch on a color field.
        "dark-ink":
          "[--switch-fill:var(--role-dark-ink)] [--switch-fill-ink:var(--role-light-ink)] [--switch-fill-strong:var(--role-dark-ink-strong)] [--switch-ink:var(--role-dark-ink)]",
        "light-ink":
          "[--switch-fill:var(--role-light-ink)] [--switch-fill-ink:var(--role-dark-ink)] [--switch-fill-strong:var(--role-light-ink-strong)] [--switch-ink:var(--role-light-ink)]",
      },
    },
    defaultVariants: {
      color: "electric-blue",
    },
  },
);

// The thumb: 16 pixels, the ink of its color off, the ink of the fill on, and 16 pixels to the end
// when the switch is on. It reads both from the switch around it, so in an error it follows.
export const classesForThumb =
  "pointer-events-none block size-4 rounded-full transition-[translate,background-color] duration-motion motion-reduce:transition-none data-checked:translate-x-4 data-checked:bg-(color:--switch-fill-ink) data-unchecked:translate-x-0 data-unchecked:bg-(color:--switch-ink)";

export type PropsForSwitch = Omit<
  PrimitiveSwitch.Root.Props,
  "className" | "color"
> &
  VariantProps<typeof variantsForSwitch> & {
    // Classes from outside win over the switch's own.
    className?: string;
  };

// A switch on Base UI, for a setting that is on or off at once. It is the track alone and has
// no label of its own: inside a `Field` the field names it, and outside one it takes a `Label`
// with `for` and an `id` on the switch, or an `aria-label`. An error outside a field is
// shown with `aria-invalid`.
export const Switch = function Switch({
  className,
  color,
  ...props
}: PropsForSwitch) {
  return (
    <PrimitiveSwitch.Root
      data-slot="switch"
      className={classNames(variantsForSwitch({ color }), className)}
      {...props}>
      <PrimitiveSwitch.Thumb
        data-slot="switch-thumb"
        className={classesForThumb}
      />
    </PrimitiveSwitch.Root>
  );
};
