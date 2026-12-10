import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { textClasses } from "./text-classes.ts";

// The look of a badge, as classes.
//
// A color gives the badge four values, each one a role, the same as a button's: its fill, that
// fill under the pointer, the letters on the fill, and its ink. The ink of the theme follows
// the same rule as every other color. In the outline look, the line is the ink at 40 percent,
// and the letters and the dot are the ink. In the soft look, the dot is the ink too. In the
// solid look, it takes the color of the letters on the fill.
//
// Hover, focus and the touch target belong only to a badge that is a link or a button, so a
// badge that only says something never looks pressable. On a touch screen, such a badge takes
// a press within 44 pixels each way, whatever its height.
//
// The color of the focus outline is named at all times, as in the button, so the outline
// never fades in from the ink of the letters.
export const badgeVariants = cva(
  [
    buttonClasses.focus,
    buttonClasses.disabled,
    textClasses.capitals,
    "relative pointer-coarse:[&:is(a,button)]:after:absolute pointer-coarse:[&:is(a,button)]:after:top-1/2 pointer-coarse:[&:is(a,button)]:after:left-1/2 pointer-coarse:[&:is(a,button)]:after:size-full pointer-coarse:[&:is(a,button)]:after:min-h-11 pointer-coarse:[&:is(a,button)]:after:min-w-11 pointer-coarse:[&:is(a,button)]:after:-translate-1/2 inline-flex shrink-0 items-center justify-center rounded-pill border whitespace-nowrap transition-colors duration-motion disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      color: {
        "deep-tech-purple":
          "[--badge-fill:var(--role-deep-tech-purple-fill)] [--badge-fill-ink:var(--role-deep-tech-purple-fill-ink)] [--badge-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--badge-ink:var(--role-deep-tech-purple-ink)]",
        "electric-blue":
          "[--badge-fill:var(--role-electric-blue-fill)] [--badge-fill-ink:var(--role-electric-blue-fill-ink)] [--badge-fill-strong:var(--role-electric-blue-fill-strong)] [--badge-ink:var(--role-electric-blue-ink)]",
        "digital-pink":
          "[--badge-fill:var(--role-digital-pink-fill)] [--badge-fill-ink:var(--role-digital-pink-fill-ink)] [--badge-fill-strong:var(--role-digital-pink-fill-strong)] [--badge-ink:var(--role-digital-pink-ink)]",
        "innovation-yellow":
          "[--badge-fill:var(--role-innovation-yellow-fill)] [--badge-fill-ink:var(--role-innovation-yellow-fill-ink)] [--badge-fill-strong:var(--role-innovation-yellow-fill-strong)] [--badge-ink:var(--role-innovation-yellow-ink)]",
        // The ink of the theme: light in the dark theme, dark in the light one.
        "ink":
          "[--badge-fill:var(--role-ink)] [--badge-fill-ink:var(--role-ground)] [--badge-fill-strong:var(--role-ink-strong)] [--badge-ink:var(--role-ink)]",
        // The two inks that stay the same in every theme, for a badge on a color field.
        "dark-ink":
          "[--badge-fill:var(--role-dark-ink)] [--badge-fill-ink:var(--role-light-ink)] [--badge-fill-strong:var(--role-dark-ink-strong)] [--badge-ink:var(--role-dark-ink)]",
        "light-ink":
          "[--badge-fill:var(--role-light-ink)] [--badge-fill-ink:var(--role-dark-ink)] [--badge-fill-strong:var(--role-light-ink-strong)] [--badge-ink:var(--role-light-ink)]",
      },
      variant: {
        // Every look names the color of its own line, and the base names none. So the classes
        // are right as they stand, also on a link that takes them without a merge. Each look
        // also sets the color of the dot.
        //
        // The line around a fill is the ring, so the fill holds its shape on any ground.
        outline:
          "border-(color:--badge-ink)/line text-(color:--badge-ink) [--badge-dot:var(--badge-ink)] [&:is(a,button)]:hover:bg-(color:--badge-ink)/quiet",
        soft: "border-transparent bg-(color:--badge-ink)/quiet text-(color:--badge-ink) [--badge-dot:var(--badge-ink)] [&:is(a,button)]:hover:bg-(color:--badge-ink)/strong",
        solid:
          "border-ring bg-(color:--badge-fill) text-(color:--badge-fill-ink) [--badge-dot:var(--badge-fill-ink)] [&:is(a,button)]:hover:bg-(color:--badge-fill-strong)",
      },
      // The heights are multiples of the unit of space.
      size: {
        default: "h-6 gap-1.5 px-2",
        large: "h-7 gap-2 px-2.5",
      },
      // A dot of 6 pixels before the text.
      point: {
        true: "before:size-1.5 before:flex-none before:rounded-full before:bg-(color:--badge-dot)",
        false: "",
      },
    },
    compoundVariants: [
      // The dot carries air inside its own box, so on its side the padding is half a unit of
      // space smaller.
      { point: true, size: "default", className: "pl-1.5" },
      { point: true, size: "large", className: "pl-2" },
    ],
    defaultVariants: {
      color: "ink",
      variant: "outline",
      size: "default",
      point: false,
    },
  },
);

export type BadgeProps = Omit<
  useRender.ComponentProps<"span">,
  "className" | "color"
> &
  VariantProps<typeof badgeVariants> & {
    // Classes from outside win over the badge's own.
    className?: string;
  };

// A small label for a status or a category, on Base UI. It is a span. To make it a link or a
// button, pass that element to `render`, such as `render={<a href="/news" />}`: only then does
// it answer the pointer and the keyboard. A badge that is a button must keep its own text, so
// its name is the text. The dot is drawn by the badge itself, and it names nothing: the text
// must say all.
export const Badge = function Badge({
  className,
  color,
  variant,
  size,
  point,
  render,
  ...props
}: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: classNames(
          badgeVariants({ color, variant, size, point }),
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      color,
      variant,
      size,
      point,
    },
  });
};
