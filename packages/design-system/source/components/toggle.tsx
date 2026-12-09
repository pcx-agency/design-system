import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// What a toggle and the items of a toggle group have in common: the touch target, the
// focus outline without its offset, the disabled look and the press nudge of the button.
// The width of the line and the corners are left to the part that uses it.
//
// On a touch screen the toggle takes a press within 44 pixels in height, and a toggle on its
// own within 44 pixels in width as well. The item of a group stays as wide as it is, because
// the items stand side by side with 2 pixels or no room between them, so a wider target would
// cover the neighbor.
//
// The color of the focus outline is named at all times, as in the button, so the outline
// never fades in from the ink of the letters.
export const toggleBase =
  "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:-translate-1/2 inline-flex shrink-0 items-center justify-center font-semi-bold whitespace-nowrap transition-colors duration-140 select-none focus-visible:outline-(length:--line-strong) outline-focus active:translate-y-px data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0";

// What a toggle that is pressed looks like: its fill with the letters of its fill, under the
// pointer too. The line around a fill is the ring, so the fill holds its shape on any ground,
// as in the button. Each look names the letters of a toggle that is off itself.
export const toggleField =
  "data-pressed:bg-(color:--toggle-fill) data-pressed:text-(color:--toggle-fill-ink) data-pressed:hover:text-(color:--toggle-fill-ink)";

// The letters of a quiet look when it is off: the quiet ink, and the ink of the color under
// the pointer. The ghost look of the toggle and the pill look of the group take it.
export const toggleQuiet =
  "text-(color:--toggle-quiet-ink) hover:text-(color:--toggle-ink)";

// The letters of the outline look when it is off: the ink of its color, as in the outline
// button, so the letters and the line around them show the same color.
export const toggleInk = "text-(color:--toggle-ink)";

// The wash of the ink of the color under the pointer, which a pressed toggle doesn't take.
export const toggleWash =
  "hover:bg-(color:--toggle-ink)/10 data-pressed:hover:bg-(color:--toggle-fill)";

// The quiet ink of a toggle that stands on the ground of the theme: the muted ink.
const quietOnGround = "[--toggle-quiet-ink:var(--role-muted-ink)]";

// A color gives the toggle five values, each one a role: its fill when pressed and the
// letters on that fill, then the ink, which is the color of the letters of the outline look
// and of a quiet look under the pointer, and the base of the wash, the quiet ink of the letters
// of a quiet look at rest, and the line of the outline look.
//
// The ink is the ink of the color, as in the button, and the line is that ink at 40 percent,
// as in the outline button. So an outline toggle that is off shows its color in its letters
// and in its line. No toggle takes the strong line of the theme.
//
// They come from the color, not from the theme, so a toggle on a field that stays dark or
// light keeps its letters and its line in reach of that field.
export const toggleColors = {
  "deep-tech-purple": `[--toggle-fill:var(--role-deep-tech-purple-fill)] [--toggle-fill-ink:var(--role-deep-tech-purple-fill-ink)] [--toggle-ink:var(--role-deep-tech-purple-ink)] ${quietOnGround} [--toggle-line:color-mix(in_srgb,var(--role-deep-tech-purple-ink)_40%,transparent)]`,
  "electric-blue": `[--toggle-fill:var(--role-electric-blue-fill)] [--toggle-fill-ink:var(--role-electric-blue-fill-ink)] [--toggle-ink:var(--role-electric-blue-ink)] ${quietOnGround} [--toggle-line:color-mix(in_srgb,var(--role-electric-blue-ink)_40%,transparent)]`,
  "digital-pink": `[--toggle-fill:var(--role-digital-pink-fill)] [--toggle-fill-ink:var(--role-digital-pink-fill-ink)] [--toggle-ink:var(--role-digital-pink-ink)] ${quietOnGround} [--toggle-line:color-mix(in_srgb,var(--role-digital-pink-ink)_40%,transparent)]`,
  "innovation-yellow": `[--toggle-fill:var(--role-innovation-yellow-fill)] [--toggle-fill-ink:var(--role-innovation-yellow-fill-ink)] [--toggle-ink:var(--role-innovation-yellow-ink)] ${quietOnGround} [--toggle-line:color-mix(in_srgb,var(--role-innovation-yellow-ink)_40%,transparent)]`,
  // The ink of the theme: light in the dark theme, dark in the light one.
  "ink": `[--toggle-fill:var(--role-ink)] [--toggle-fill-ink:var(--role-ground)] [--toggle-ink:var(--role-ink)] ${quietOnGround} [--toggle-line:color-mix(in_srgb,var(--role-ink)_40%,transparent)]`,
  // The two inks that stay the same in every theme, for a toggle on a color field. Their
  // quiet ink is the ink itself, thinned.
  "dark-ink":
    "[--toggle-fill:var(--role-dark-ink)] [--toggle-fill-ink:var(--role-light-ink)] [--toggle-ink:var(--role-dark-ink)] [--toggle-quiet-ink:color-mix(in_srgb,var(--role-dark-ink)_72%,transparent)] [--toggle-line:color-mix(in_srgb,var(--role-dark-ink)_40%,transparent)]",
  "light-ink":
    "[--toggle-fill:var(--role-light-ink)] [--toggle-fill-ink:var(--role-dark-ink)] [--toggle-ink:var(--role-light-ink)] [--toggle-quiet-ink:color-mix(in_srgb,var(--role-light-ink)_72%,transparent)] [--toggle-line:color-mix(in_srgb,var(--role-light-ink)_40%,transparent)]",
} as const;

// The look of a toggle, as classes.
//
// Every look names the color of its own line, and the base names none. The sizes are the
// button's, so a toggle stands beside a button at the same height.
export const toggleVariants = cva(
  `${toggleBase} rounded-control border pointer-coarse:after:min-w-11 focus-visible:outline-offset-3`,
  {
    variants: {
      color: toggleColors,
      variant: {
        ghost: `border-transparent data-pressed:border-ring ${toggleQuiet} ${toggleField} ${toggleWash}`,
        // Pressed, the line turns to the ring around the fill.
        outline: `border-(color:--toggle-line) data-pressed:border-ring ${toggleInk} ${toggleField} ${toggleWash}`,
      },
      size: {
        "small":
          "h-8 gap-1.5 px-3 text-small has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-4",
        "default":
          "h-10 gap-2 px-5 text-body has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4 [&_svg:not([class*='size-'])]:size-4.5",
        "large":
          "h-12 gap-2.5 px-6 text-sub-heading has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5 [&_svg:not([class*='size-'])]:size-5",
        "icon-small": "size-8 [&_svg:not([class*='size-'])]:size-4",
        "icon": "size-10 [&_svg:not([class*='size-'])]:size-4.5",
        "icon-large": "size-12 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      color: "ink",
      variant: "ghost",
      size: "default",
    },
  },
);

export type ToggleProps = Omit<TogglePrimitive.Props, "className" | "color"> &
  VariantProps<typeof toggleVariants> & {
    // Classes from outside win over the toggle's own.
    className?: string;
  };

// A button with two states, on and off, on Base UI. Base UI marks the one that is on with
// `data-pressed`, and the toggle shows it as its fill. A toggle with only an icon needs an
// `aria-label`, because nothing else names it. An icon beside text takes
// `data-icon="inline-start"` or `data-icon="inline-end"`.
export const Toggle = function Toggle({
  className,
  color,
  variant,
  size,
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={classNames(
        toggleVariants({ color, variant, size }),
        className,
      )}
      {...props}
    />
  );
};
