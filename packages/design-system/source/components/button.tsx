import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { classNames } from "../class-names.ts";

// The look of a button, as classes. A link that should look like a button takes them too.
//
// A color gives the button four values, each one a role, so the button follows the theme:
// its fill, that fill under the pointer, the letters on the fill, and its ink, which is the
// color of its letters and lines when it has no fill.
//
// A look says which of them the button uses. The default look is filled. The others are
// quiet: they take the ink, and a wash of it under the pointer. A wash is never stronger than
// the letters on it can take: a test holds every color to AA on its strongest wash.
//
// On a touch screen the button takes a press within 44 pixels each way, whatever its height:
// an unseen box, centered on it, is never smaller than that.
//
// The color of the focus outline is named at all times, and only its line waits for the
// focus. The button animates its colors, and the color of an outline is one of them: named
// only on focus, it would start as the ink of the letters and fade to the focus color.
//
// A button that can't be used is half as strong. A button that waits is not one of those: it
// says "working on it", so it keeps its full strength, and the spinner inside it stays as
// clear as its word. It names both of its states, so it wins over the fade whatever the order
// of the two rules.
export const buttonVariants = cva(
  "relative pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 pointer-coarse:after:-translate-1/2 inline-flex shrink-0 items-center justify-center rounded-control border font-semi-bold whitespace-nowrap transition-colors duration-motion select-none focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-3 outline-focus active:not-aria-[haspopup]:translate-y-px data-disabled:pointer-events-none data-disabled:opacity-50 data-waiting:data-disabled:opacity-100 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      color: {
        "deep-tech-purple":
          "[--button-fill:var(--role-deep-tech-purple-fill)] [--button-fill-ink:var(--role-deep-tech-purple-fill-ink)] [--button-fill-strong:var(--role-deep-tech-purple-fill-strong)] [--button-ink:var(--role-deep-tech-purple-ink)]",
        "electric-blue":
          "[--button-fill:var(--role-electric-blue-fill)] [--button-fill-ink:var(--role-electric-blue-fill-ink)] [--button-fill-strong:var(--role-electric-blue-fill-strong)] [--button-ink:var(--role-electric-blue-ink)]",
        "digital-pink":
          "[--button-fill:var(--role-digital-pink-fill)] [--button-fill-ink:var(--role-digital-pink-fill-ink)] [--button-fill-strong:var(--role-digital-pink-fill-strong)] [--button-ink:var(--role-digital-pink-ink)]",
        "innovation-yellow":
          "[--button-fill:var(--role-innovation-yellow-fill)] [--button-fill-ink:var(--role-innovation-yellow-fill-ink)] [--button-fill-strong:var(--role-innovation-yellow-fill-strong)] [--button-ink:var(--role-innovation-yellow-ink)]",
        // The ink of the theme: light in the dark theme, dark in the light one.
        "ink":
          "[--button-fill:var(--role-ink)] [--button-fill-ink:var(--role-ground)] [--button-fill-strong:var(--role-ink-strong)] [--button-ink:var(--role-ink)]",
        // The two inks that stay the same in every theme, for a button on a color field.
        "dark-ink":
          "[--button-fill:var(--role-dark-ink)] [--button-fill-ink:var(--role-light-ink)] [--button-fill-strong:var(--role-dark-ink-strong)] [--button-ink:var(--role-dark-ink)]",
        "light-ink":
          "[--button-fill:var(--role-light-ink)] [--button-fill-ink:var(--role-dark-ink)] [--button-fill-strong:var(--role-light-ink-strong)] [--button-ink:var(--role-light-ink)]",
      },
      variant: {
        // Every look names the color of its own line, and the base names none. So the classes
        // are right as they stand, also on a link that takes them without a merge.
        //
        // The line around a fill is the ring, so the fill holds its shape on any ground.
        default:
          "border-ring bg-(color:--button-fill) text-(color:--button-fill-ink) hover:bg-(color:--button-fill-strong)",
        secondary:
          "border-transparent bg-(color:--button-ink)/10 text-(color:--button-ink) hover:bg-(color:--button-ink)/16 aria-expanded:bg-(color:--button-ink)/16",
        outline:
          "border-(color:--button-ink)/40 text-(color:--button-ink) hover:bg-(color:--button-ink)/10 aria-expanded:bg-(color:--button-ink)/10",
        ghost:
          "border-transparent text-(color:--button-ink) hover:bg-(color:--button-ink)/10 aria-expanded:bg-(color:--button-ink)/10",
        link: "border-transparent text-(color:--button-ink) underline-offset-4 hover:underline",
      },
      // The heights are multiples of the unit of space. An icon grows with its button.
      //
      // An icon carries air inside its own box, so beside one the padding is one unit of space
      // smaller. The icon says where it stands with `data-icon`: "inline-start" or "inline-end".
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
      color: "electric-blue",
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = Omit<ButtonPrimitive.Props, "className" | "color"> &
  VariantProps<typeof buttonVariants> & {
    // Classes from outside win over the button's own.
    className?: string;
    // True while the work its press started is under way. The button keeps its color and the
    // focus, takes no further press and says that it is busy.
    isWaiting?: boolean;
  };

// A button on Base UI, for an action. It keeps the meaning of a button, so a link is never
// passed to it: a link that should look like a button takes the classes of `buttonVariants`
// itself. A button that sends a form needs `type="submit"`. A button with only an icon needs
// an `aria-label`. An icon beside text takes `data-icon="inline-start"` or
// `data-icon="inline-end"`.
//
// While the work of a press is under way, the caller sets `isWaiting`, puts a Spinner in the
// place of the mark and changes the word, so nothing is said by the ring alone. The button
// then takes no press, so a form is never sent twice. It is disabled the way Base UI keeps a
// button in the order of the keyboard, so the focus stays on it and a person on the keyboard
// is not dropped to the top of the page. A screen reader hears that it is busy.
export const Button = function Button({
  className,
  color,
  variant,
  size,
  isWaiting = false,
  disabled,
  focusableWhenDisabled,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-waiting={isWaiting ? "" : undefined}
      aria-busy={isWaiting ? true : undefined}
      disabled={isWaiting ? true : disabled}
      focusableWhenDisabled={isWaiting ? true : focusableWhenDisabled}
      className={classNames(
        buttonVariants({ color, variant, size }),
        className,
      )}
      {...props}
    />
  );
};
