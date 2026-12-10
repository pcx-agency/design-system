import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

// The heading tags a title can take.
const headings = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

export type PropsForCard = ClassNamed<ComponentProps<"div">>;

// A block that holds one thing and what belongs to it: a hairline in the quiet line around it,
// the corner of a control, 24 pixels of room inside and 16 between its blocks. It has no fill,
// so it stands on the ground of the page, and no shadow. A card never holds another card. A
// card with a `AnchorForCard` takes the strong line under the pointer. Other links and buttons in
// such a card stay above the link, so they still take their own press.
export const Card = function Card({ className, ...props }: PropsForCard) {
  return (
    <div
      data-slot="card"
      className={classNames(
        "relative flex flex-col gap-4 rounded-control border border-line p-6 text-ink [&_:is(a,button):not([data-slot=card-link])]:relative [&_:is(a,button):not([data-slot=card-link])]:z-10",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForHeaderForCard = ClassNamed<ComponentProps<"div">>;

// The head of a card: its title, the action at the end of the first line, and the words under
// the title. Put the action right after the title in the markup, so the keyboard reaches them
// in the order they stand. A long title wraps inside its own room and never runs under the
// action.
export const HeaderForCard = function HeaderForCard({
  className,
  ...props
}: PropsForHeaderForCard) {
  return (
    <div
      data-slot="card-header"
      className={classNames("flex flex-wrap gap-x-4 gap-y-1", className)}
      {...props}
    />
  );
};

export type PropsForTitleForCard = ClassNamed<ComponentProps<"h3">> & {
  // The level of the heading, so the page keeps its outline. Third by default: set the level
  // one below the heading the card stands under.
  level?: keyof typeof headings;
};

// The name of the card, as a real heading in the sub-heading style. It takes the room the
// action leaves. Put a `AnchorForCard` inside it to make the whole card pressable.
export const TitleForCard = function TitleForCard({
  className,
  level = 3,
  ...props
}: PropsForTitleForCard) {
  const Heading = headings[level];
  return (
    <Heading
      data-slot="card-title"
      className={classNames(
        "min-w-0 flex-1 text-sub-heading text-balance text-ink",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForDescriptionForCard = ClassNamed<ComponentProps<"p">>;

// The words under the title: a paragraph in the small style in the muted ink. It takes the full
// row of the header, so it starts on a line of its own, under the title and its action.
export const DescriptionForCard = function DescriptionForCard({
  className,
  ...props
}: PropsForDescriptionForCard) {
  return (
    <p
      data-slot="card-description"
      className={classNames(
        "w-full text-small text-pretty text-muted-ink",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForActionForCard = ClassNamed<ComponentProps<"div">>;

// What a person can do with the card, at the end of the first line of the title. It is as tall
// as that line and centers its button on it, so a small button reaches past the line by 4
// pixels each way and the title and the button share one middle line.
export const ActionForCard = function ActionForCard({
  className,
  ...props
}: PropsForActionForCard) {
  return (
    <div
      data-slot="card-action"
      className={classNames("flex h-6 shrink-0 items-center", className)}
      {...props}
    />
  );
};

export type PropsForContentForCard = ClassNamed<ComponentProps<"div">>;

// The body of the card: running words in the body style, or anything that belongs to the card.
export const ContentForCard = function ContentForCard({
  className,
  ...props
}: PropsForContentForCard) {
  return (
    <div
      data-slot="card-content"
      className={classNames("text-body text-pretty text-ink", className)}
      {...props}
    />
  );
};

export type PropsForFooterForCard = ClassNamed<ComponentProps<"div">>;

// The foot of the card, with no fill and no line. The actions stand at the end, the main one
// last, and the foot keeps to the bottom of the card where a neighbor is taller. Actions that
// wrap stand 12 pixels apart, so a small button still takes a press in 44 pixels.
export const FooterForCard = function FooterForCard({
  className,
  ...props
}: PropsForFooterForCard) {
  return (
    <div
      data-slot="card-footer"
      className={classNames(
        "mt-auto flex flex-wrap items-center justify-end gap-x-2 gap-y-3",
        className,
      )}
      {...props}
    />
  );
};

export type PropsForAnchorForCard = ClassNamed<useRender.ComponentProps<"a">>;

// The link that makes a whole card pressable, the right way: a real link, which stands inside
// the title so the title names it. An unseen box of the link, drawn from its `::after`, covers
// the card, so a press anywhere on the card follows the link, and the focus outline of the
// button stands around the whole card from the keyboard. Under the pointer the box draws a
// hairline in the strong line over the line of the card, so a card in a group, which has no
// line of its own, shows its whole frame too. It needs an `href`. A link of a router
// passes its element to `render`, such as `render={<NextLink href="/" />}`. The card must hold
// no other positioned parent between itself and the link. Never make a card pressable with a
// press handler on a `div`: a screen reader and the keyboard would not know it. The name is
// `AnchorForCard` because the long-letter rule bars "Link" before "For".
export const AnchorForCard = function AnchorForCard({
  className,
  render,
  ...props
}: PropsForAnchorForCard) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: classNames(
          "outline-none outline-focus after:absolute after:-inset-px after:rounded-control after:outline-focus pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 hover:after:outline hover:after:-outline-offset-1 hover:after:outline-strong-line focus-visible:after:outline-(length:--line-strong) focus-visible:after:outline-offset-focus focus-visible:after:outline-focus",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "card-link" },
  });
};

// The counts of cards a group puts side by side, each with the lines of its own. A card of the
// group has no frame of its own: the group draws one frame, and one hairline between two
// neighbors. Below the tablet width the cards stand stacked, with a line between each. From
// the tablet width they stand in rows of the count, with a line before each card that is not
// first in its row and above each card that is not in the first row. Four cards are too narrow
// for their words beside a page's own columns until the wide width, so a group of four stands
// in two columns from the tablet width and in four from the wide one. Every class stands
// written out in full, so Tailwind finds it.
const groupColumns = {
  2: "tablet:grid-cols-2 tablet:*:nth-[-n+2]:border-t-0 tablet:*:nth-[2n]:border-s",
  4: "tablet:grid-cols-2 tablet:*:nth-[-n+2]:border-t-0 tablet:*:nth-[2n]:border-s wide:grid-cols-4 wide:*:nth-[-n+4]:border-t-0 wide:*:border-s wide:*:nth-[4n+1]:border-s-0",
} as const;

export type PropsForGroupForCard = ClassNamed<ComponentProps<"div">> & {
  // How many cards stand side by side from the tablet width: two, or four.
  columns?: keyof typeof groupColumns;
};

// Several cards that stand together without a row of boxes: one frame in the quiet line around
// all of them, and one hairline between two neighbors. The cards of a group are all as tall as
// the tallest, and each keeps its footer at the bottom.
export const GroupForCard = function GroupForCard({
  className,
  columns = 2,
  ...props
}: PropsForGroupForCard) {
  return (
    <div
      data-slot="card-group"
      className={classNames(
        "grid grid-cols-1 rounded-control border border-line *:rounded-none *:border-0 *:border-line *:not-first:border-t",
        groupColumns[columns],
        className,
      )}
      {...props}
    />
  );
};
