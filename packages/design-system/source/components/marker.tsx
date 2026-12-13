import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { Fragment } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

// The two colors of a marker, by color: its dashed line and its wash. The line is the ink of
// the color. The wash is its fill, at the strong strength. Deep Tech Purple washes with its
// ink instead, because its fill is so dark that a wash of it reads grey. Slate is the quiet
// one: the muted ink for the line and the well for the wash.
//
// A panel that stands in a marker of its own, such as a block of the Brand core page, takes
// these classes with `markerSurface`.
export const markerColors = {
  "deep-tech-purple":
    "[--marker-line:var(--role-deep-tech-purple-ink)] [--marker-wash:var(--role-deep-tech-purple-ink)]",
  "electric-blue":
    "[--marker-line:var(--role-electric-blue-ink)] [--marker-wash:var(--role-electric-blue-fill)]",
  "digital-pink":
    "[--marker-line:var(--role-digital-pink-ink)] [--marker-wash:var(--role-digital-pink-fill)]",
  "innovation-yellow":
    "[--marker-line:var(--role-innovation-yellow-ink)] [--marker-wash:var(--role-innovation-yellow-fill)]",
  "slate":
    "[--marker-line:var(--role-muted-ink)] [--marker-wash:var(--role-well)]",
} as const;

export type MarkerColor = keyof typeof markerColors;

// The line and the wash of a marker, in the color that `markerColors` sets on the same element.
export const markerSurface =
  "border border-dashed border-(color:--marker-line) bg-(color:--marker-wash)/strong";

// The look of a marker, as classes. Its size is in em, so it grows with the type it marks.
export const markerVariants = cva([markerSurface, "text-ink"], {
  variants: {
    color: markerColors,
    form: {
      // In running text: it follows the words over the line breaks, and each line takes its
      // own corners and room.
      running: "rounded-control box-decoration-clone px-[0.2em] py-[0.04em]",
      // In display type: one line, a box that hugs the letters, so it never grows into a slab
      // or meets the line above.
      tight:
        "inline-block rounded-[0.14em] px-[0.14em] pt-[0.04em] pb-[0.06em] leading-[0.98] whitespace-nowrap",
      // For one letter: a square of 1.2 times the size of the type, with the letter in its
      // middle.
      square:
        "flex aspect-square w-[1.2em] shrink-0 items-center justify-center rounded-[0.12em] leading-none",
    },
  },
  defaultVariants: {
    form: "running",
  },
});

export type MarkerForm = NonNullable<
  VariantProps<typeof markerVariants>["form"]
>;

export type MarkerProps = Omit<
  ComponentProps<"mark">,
  "className" | "color"
> & {
  color: MarkerColor;
  form?: MarkerForm;
  // Classes from outside win over the marker's own.
  className?: string;
};

// The highlight of the brand: words on a light wash of one brand color, inside a thin dashed
// line of that color, the way a reader marks what matters on a page. It is a `mark`, so a
// screen reader can tell the words apart. It says nothing by its color alone: the words must
// say all.
export const Marker = function Marker({
  color,
  form,
  className,
  ...props
}: MarkerProps) {
  return (
    <mark
      data-slot="marker"
      className={classNames(markerVariants({ color, form }), className)}
      {...props}
    />
  );
};

export type MarkerPhraseProps = {
  color: MarkerColor;
  // The words under the marker.
  marked: string;
  // The text that follows them, which may start with a mark of punctuation.
  after: string;
  // A phrase is running text or display type. A square holds one letter, never a phrase.
  form?: Exclude<MarkerForm, "square">;
};

// The marks of punctuation that keep to the marker they follow.
const punctuation = /^[.,:;!?]/;

// Words in a marker with the text that follows them. A mark of punctuation straight after the
// marker, such as a full stop, a comma or a question mark, keeps a small space from it and never
// starts a line of its own. A short or tight phrase also keeps to one line with that mark, and a
// long one breaks over the lines.
export const MarkerPhrase = function MarkerPhrase({
  color,
  marked,
  after,
  form = "running",
}: MarkerPhraseProps) {
  const hasMark = punctuation.test(after);
  return (
    <Fragment>
      <span
        data-slot="marker-phrase"
        className={
          form === "tight" || marked.length < 24 ? "whitespace-nowrap" : ""
        }>
        <Marker color={color} form={form}>
          {marked}
        </Marker>
        {hasMark ? <span className="ml-[0.08em]">{after[0]}</span> : null}
      </span>
      {hasMark ? after.slice(1) : after}
    </Fragment>
  );
};
