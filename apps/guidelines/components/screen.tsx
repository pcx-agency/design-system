import type { ReactNode, Ref } from "react";

type PropsForScreenHead = {
  // The name of the screen, in the heading style.
  title: string;
  // The level of the heading of the name: one under the nearest heading of the page above the
  // screen. Third by default, for a screen in a section; second in the figure of the opening.
  headingLevel?: 2 | 3;
  // One quiet line under the name.
  text: ReactNode;
  // True where the line changes as a person uses the example, so a screen reader says it again.
  isLive?: boolean;
  // What stands at the end of the head: an action, a group, a search bar or a count.
  children?: ReactNode;
  // True where the end is a field, such as a search bar. Below the narrow width it moves under
  // the name and takes the full width, so its line ends where the body of the screen ends.
  isWideEnd?: boolean;
};

// The head of an example that is a small screen of the sample project tool: the name of the
// screen with one quiet line under it, and what belongs at its end. The two are centered on
// one line, and 24 pixels stand under the head, where the body of the screen starts with its
// dashed line. Every example that is a screen starts with this, so the screens of every page
// line up the same way. Where the head is too narrow for both, the end moves under the name.
export const ScreenHead = function ScreenHead({
  title,
  headingLevel = 3,
  text,
  isLive = false,
  isWideEnd = false,
  children,
}: PropsForScreenHead) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 pb-6">
      <div className="min-w-0">
        <Heading className="text-heading text-ink">{title}</Heading>
        <p
          className="mt-1 text-body text-pretty text-muted-ink"
          aria-live={isLive ? "polite" : undefined}>
          {text}
        </p>
      </div>
      {children === undefined ? null : (
        <div
          className={`flex max-w-full shrink-0 items-center ${isWideEnd ? "max-narrow:w-full" : ""}`}>
          {children}
        </div>
      )}
    </div>
  );
};

export type Fact = {
  // What the fact is, such as "Owner".
  term: string;
  // What it holds, such as the name of a person.
  value: ReactNode;
};

type FactsProps = {
  items: readonly Fact[];
  // A line above the first fact too, where the list starts under the head of a screen or reads
  // on from the facts above it.
  hasLineAbove?: boolean;
  // The small list of a figure or of a picture of a state: the small style, and less room
  // between the lines.
  isCompact?: boolean;
  // The room around the list, as classes: it stands where its example puts it.
  className?: string;
};

// The facts of a screen, one to a line, with a dashed line between them: what each fact is at
// the start of the line, in the quiet small style, and what it holds at the end, in the ink.
// So the list has two straight edges, the same two as the head of the screen above it. A list
// that starts with no line above it starts with no room above it either, and the last fact
// keeps no room under it: what follows the list brings its own. Every example that shows facts
// uses this, so a fact reads the same on every page.
export const Facts = function Facts({
  items,
  hasLineAbove = false,
  isCompact = false,
  className = "",
}: FactsProps) {
  return (
    <dl
      className={`dash-between ${hasLineAbove ? "dash-top" : ""} ${className}`}>
      {items.map((item) => (
        <div
          key={item.term}
          className={`flex items-baseline justify-between gap-6 last:pb-0 ${isCompact ? "py-3" : "py-4"} ${hasLineAbove ? "" : "first:pt-0"}`}>
          <dt className="text-small text-muted-ink">{item.term}</dt>
          <dd
            className={`min-w-0 text-end wrap-break-word text-ink ${isCompact ? "text-small" : "text-body"}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

type PropsForScreenList = {
  // The rows of the list: a `ScreenRow` each, or a row of its own where the list needs columns.
  children: ReactNode;
  // True where the rows change with a choice above them, so a screen reader says the new rows.
  isLive?: boolean;
  // False where the list starts with no line above it.
  hasLineAbove?: boolean;
  // The room and the size of the list, as classes, where its screen sets them.
  className?: string;
};

// The body of a screen under its head: the rows of the screen, with a dashed line above the
// first row and between the rows. The "In use" examples and the other screens of the Alert
// dialog, Collapsible, Context menu, Hover card, Input, Input group, Multi-line input, Native
// select, Navigation menu, Pagination, Pop-up, Select, Sheet, Slider, Switch, Toggle, Toggle
// group and Trail pages use it, so every list of a screen starts and parts its rows the same way.
export const ScreenList = function ScreenList({
  children,
  isLive = false,
  hasLineAbove = true,
  className = "",
}: PropsForScreenList) {
  return (
    <ul
      className={`dash-between ${hasLineAbove ? "dash-top" : "*:first:pt-0"} ${className}`}
      aria-live={isLive ? "polite" : undefined}>
      {children}
    </ul>
  );
};

// The room between the start of a row and its end, as whole classes, so Tailwind finds them.
const rowGaps = {
  4: "gap-4",
  6: "gap-6",
  8: "gap-8",
} as const;

type PropsForScreenRow = {
  // The start of the row, then its end: the words of the row, then its action or its value.
  children: ReactNode;
  // How the start and the end of the row line up. The middle suits a row whose end is a
  // control; the first line of words suits a row whose end is a word, such as a date.
  align?: "center" | "baseline";
  // The room between the start and the end, in steps of the spacing scale.
  gap?: keyof typeof rowGaps;
  // True where the end is a field, such as a select. Below the narrow width it moves under the
  // words of the row and takes the full width, as the end of the head of a screen does.
  isWideEnd?: boolean;
  // The row itself, where its example moves the focus from one row to the next.
  ref?: Ref<HTMLLIElement>;
};

// One row of a `ScreenList`: its words at the start and what belongs to them at the end, on
// one line, with 16 pixels above and under them. The pages that list their rows in a screen
// use it, so the rows of every screen keep one height and one edge.
export const ScreenRow = function ScreenRow({
  children,
  align = "center",
  gap = 6,
  isWideEnd = false,
  ref,
}: PropsForScreenRow) {
  return (
    <li
      ref={ref}
      className={`flex ${align === "baseline" ? "items-baseline" : "items-center"} justify-between ${rowGaps[gap]} py-4 ${isWideEnd ? "max-narrow:flex-col max-narrow:items-stretch max-narrow:gap-3" : ""}`}>
      {children}
    </li>
  );
};

type PropsForScreenFoot = {
  // The actions, the main one last.
  children: ReactNode;
  // The room above the line of the foot, as classes, where the body over it brings none.
  className?: string;
};

// The foot of a screen that is a form: its actions at the end edge, under a dashed line, the
// main one last. It stands after the fields, so a person on the keyboard reaches the action
// once the fields are done. Every screen that saves what its fields hold ends with this.
export const ScreenFoot = function ScreenFoot({
  children,
  className = "",
}: PropsForScreenFoot) {
  return (
    <div
      className={`flex flex-wrap items-center justify-end gap-3 dash-top pt-6 ${className}`}>
      {children}
    </div>
  );
};

type PropsForRowWords = {
  // The name of the row, in the ink.
  name: ReactNode;
  // One quiet line under the name, such as a date or a type.
  detail: ReactNode;
  // True where the line is a full sentence, which takes the body style, the size of the name.
  isSentence?: boolean;
};

// The words at the start of a ScreenRow: the name in the ink, one quiet line under it.
export const RowWords = function RowWords({
  name,
  detail,
  isSentence = false,
}: PropsForRowWords) {
  return (
    <span className="grid min-w-0 gap-1">
      <span className="text-body text-ink">{name}</span>
      <span
        className={`text-pretty text-muted-ink ${isSentence ? "text-body" : "text-small"}`}>
        {detail}
      </span>
    </span>
  );
};
