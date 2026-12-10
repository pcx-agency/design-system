import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { layerClasses } from "./layer.ts";

export type EmptyProps = ClassNamed<ComponentProps<"div">> & {
  // The default has no frame. The outline draws a dashed hairline around the place.
  variant?: "default" | "outline";
  // True where the place appears after a search or a filter, so a screen reader announces it.
  // A place that is there when the page loads is not announced, and stays false.
  isLive?: boolean;
};

// A place that has nothing in it yet, or nothing after a search: a centered column with a mark
// in a tile, a title, a description and the actions that fill the place, 48 pixels above and
// below. It has
// no frame by default. The outline draws a dashed hairline in the quiet line, dashed because
// nothing is there yet. A caller sets `isLive` where the place appears after a search or a
// filter: the part then has `role="status"`. A status that appears with its words in it is
// announced by some screen readers and passed over by others, because ARIA reads the changes
// inside a live region and not the region's arrival. So the caller also keeps a count or a
// read-out in the page from the start, whose change says the news every time.
export const Empty = function Empty({
  className,
  variant = "default",
  isLive = false,
  ...props
}: EmptyProps) {
  return (
    <div
      data-slot="empty"
      data-variant={variant}
      role={isLive ? "status" : undefined}
      className={classNames(
        "flex w-full min-w-0 flex-col items-center px-6 py-12 text-center",
        variant === "outline" &&
          "rounded-control border border-dashed border-line",
        className,
      )}
      {...props}
    />
  );
};

// The four brand colors of the tile, the colors of the Avatar and of the tile of the Item under
// the same names. A color gives the tile one value, its ink: the color of the mark, of the line
// and of the field (the ink at 10 percent). The ink of every color is held to AA against the
// ground, so the mark and the line are found in both themes.
//
// The ink of Innovation Yellow in the light theme is its amber, the dark tone that can be
// read, so a yellow tile there is an amber mark and line on a beige field, as the warning of
// the Alert and of the Color page is. In the dark theme the ink is yellow itself.
const tileColors = {
  "deep-tech-purple": "[--empty-ink:var(--role-deep-tech-purple-ink)]",
  "electric-blue": "[--empty-ink:var(--role-electric-blue-ink)]",
  "digital-pink": "[--empty-ink:var(--role-digital-pink-ink)]",
  "innovation-yellow": "[--empty-ink:var(--role-innovation-yellow-ink)]",
} as const;

export type EmptyMediaProps = ClassNamed<
  Omit<ComponentProps<"div">, "color">
> & {
  // The brand color of the tile, Electric Blue by default.
  color?: keyof typeof tileColors;
};

// The one mark of the place, in a tile of 48 pixels: the tile of the Item, with the corner of a
// control, a hairline, a field of its ink at 10 percent and a mark of 24 pixels in that ink. A
// caller picks the color by the role of the place, such as Digital Pink for a place that failed
// to load. The tile is hidden from a screen reader, because the title says what the place is.
export const EmptyMedia = function EmptyMedia({
  className,
  color = "electric-blue",
  ...props
}: EmptyMediaProps) {
  return (
    <div
      data-slot="empty-media"
      data-color={color}
      aria-hidden="true"
      className={classNames(
        "mb-6 flex size-12 shrink-0 items-center justify-center rounded-control border border-(color:--empty-ink) bg-(color:--empty-ink)/quiet text-(color:--empty-ink) [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-6",
        tileColors[color],
        className,
      )}
      {...props}
    />
  );
};

// The heading tags a title can take.
const headings = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

export type EmptyTitleProps = ClassNamed<ComponentProps<"h3">> & {
  // The level of the heading, so the page keeps its outline. Third by default: set the level
  // one below the heading the place stands under.
  level?: keyof typeof headings;
};

// The name of the place, as a real heading in the sub-heading style. It takes the column of the
// words, at most 384 pixels wide, as the description and the actions do, so the three share one
// box and one edge whatever the length of each.
export const EmptyTitle = function EmptyTitle({
  className,
  level = 3,
  ...props
}: EmptyTitleProps) {
  const Heading = headings[level];
  return (
    <Heading
      data-slot="empty-title"
      className={classNames(
        "w-full max-w-96 text-sub-heading text-balance text-ink",
        className,
      )}
      {...props}
    />
  );
};

export type EmptyDescriptionProps = ClassNamed<ComponentProps<"p">>;

// What the place is for and what a person can do, as a real paragraph in the body style in the
// muted ink, in the column of the words, at most 384 pixels wide, with 8 pixels above it. The
// style is the one the layers share for the words under a title, so the two never part.
export const EmptyDescription = function EmptyDescription({
  className,
  ...props
}: EmptyDescriptionProps) {
  return (
    <p
      data-slot="empty-description"
      className={classNames(
        "mt-2 w-full max-w-96",
        layerClasses.description,
        className,
      )}
      {...props}
    />
  );
};

export type EmptyContentProps = ClassNamed<ComponentProps<"div">>;

// The actions of the place, in a row that wraps, 24 pixels under the words. The caller puts the
// main action last and gives it the color of the tile, so the place is one color. Rows of
// actions that wrap stand 12 pixels apart, so a small button still takes a press in 44 pixels.
export const EmptyContent = function EmptyContent({
  className,
  ...props
}: EmptyContentProps) {
  return (
    <div
      data-slot="empty-content"
      className={classNames(
        "mt-6 flex w-full max-w-96 flex-wrap items-center justify-center gap-x-2 gap-y-3",
        className,
      )}
      {...props}
    />
  );
};
