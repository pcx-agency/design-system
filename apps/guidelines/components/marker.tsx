import { Fragment } from "react";
import type { ReactNode } from "react";

// The two colors of a highlight, by brand color: its dashed line and its wash.
export const markerColors = {
  "electric-blue":
    "[--role-highlight:var(--role-electric-blue-ink)] [--part-wash:var(--role-electric-blue-fill)]",
  "digital-pink":
    "[--role-highlight:var(--role-digital-pink-ink)] [--part-wash:var(--role-digital-pink-fill)]",
  "deep-tech-purple":
    "[--role-highlight:var(--role-deep-tech-purple-ink)] [--part-wash:var(--role-deep-tech-purple-ink)]",
  "innovation-yellow":
    "[--role-highlight:var(--role-innovation-yellow-ink)] [--part-wash:var(--role-innovation-yellow-fill)]",
  "slate":
    "[--role-highlight:var(--role-muted-ink)] [--part-wash:var(--role-well)]",
};

export type MarkerColor = keyof typeof markerColors;

// The highlight of the brand: words on a light wash of one brand color, inside a thin dashed
// line of that color, the way a reader marks what matters on a page. In running text it
// follows the words over the line breaks. In display type it is tight: one line, a box that
// hugs the letters, so it never grows into a slab or meets the line above.
export const Marker = function Marker({
  color,
  isTight = false,
  children,
}: {
  color: MarkerColor;
  isTight?: boolean;
  children: ReactNode;
}) {
  const shape = isTight
    ? "inline-block rounded-[0.14em] px-[0.14em] pt-[0.04em] pb-[0.06em] leading-[0.98] whitespace-nowrap"
    : "rounded-control box-decoration-clone px-[0.2em] py-[0.04em]";
  return (
    <mark
      className={`border border-dashed border-(color:--role-highlight) bg-(color:--part-wash)/strong text-ink ${shape} ${markerColors[color]}`}>
      {children}
    </mark>
  );
};

// A highlight with the text that follows it. A mark of punctuation straight after the
// highlight, such as a full stop, a comma or a question mark, keeps a small space from it. A short
// or tight highlight also keeps to one line
// with that mark, and a long one breaks over the lines.
export const MarkerPhrase = function MarkerPhrase({
  color,
  marked,
  after,
  isTight = false,
}: {
  color: MarkerColor;
  marked: string;
  after: string;
  isTight?: boolean;
}) {
  const hasMark = /^[.,:;!?]/.test(after);
  return (
    <Fragment>
      <span
        className={isTight || marked.length < 24 ? "whitespace-nowrap" : ""}>
        <Marker color={color} isTight={isTight}>
          {marked}
        </Marker>
        {hasMark ? <span className="ml-[0.08em]">{after[0]}</span> : null}
      </span>
      {hasMark ? after.slice(1) : after}
    </Fragment>
  );
};
