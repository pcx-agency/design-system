"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";
import type { ComponentProps, ReactElement } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import type { tileColors } from "./item-classes.ts";
import { besideWords, itemMediaVariants } from "./item-classes.ts";

// Whether an item stands inside a group. The group is a list, so its items are list items.
const InGroup = createContext(false);

export type ItemProps = ClassNamed<ComponentProps<"div">>;

// One row of a list: what stands at the start (a mark, a tile, an avatar or a picture), a name
// with a second line close under it, and what stands at the end (a value, actions or a
// control). It is a list item inside an `ItemGroup` and a `div` anywhere else, so a list never
// holds anything that is not a list item. It is at least 72 pixels tall, with 16 above and
// below, and its words wrap, so nothing is cut. It has no box: the group parts its items with
// the dashed hairline, and a row that needs a box of its own is a Card. A caller must not put
// an `Item` that is a link inside a link: an `ItemLink` makes the whole row pressable.
export const Item = function Item({ className, ...props }: ItemProps) {
  const isInGroup = useContext(InGroup);
  // A list item takes the props of a `div`, so one type serves both.
  const Element = (isInGroup ? "li" : "div") as "div";
  return (
    <Element
      data-slot="item"
      className={classNames(
        "group/item relative isolate flex min-h-18 w-full items-center gap-4 py-4 text-ink",
        className,
      )}
      {...props}
    />
  );
};

export type ItemGroupProps = ClassNamed<ComponentProps<"ul">>;

// A list of items, divided by the dashed hairline, with no line above the first item or below
// the last. It is a real `ul`. Its role is written out because Safari drops the list from a
// list with no markers, and a screen reader then no longer counts its items.
export const ItemGroup = function ItemGroup({
  className,
  ...props
}: ItemGroupProps) {
  return (
    <InGroup value={true}>
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari needs it, see above */}
      <ul
        data-slot="item-group"
        role="list"
        className={classNames("flex w-full flex-col dash-between", className)}
        {...props}
      />
    </InGroup>
  );
};

export type ItemMediaProps = ClassNamed<Omit<ComponentProps<"div">, "color">> &
  Omit<VariantProps<typeof itemMediaVariants>, "color"> & {
    // The color of a tile, Electric Blue by default. A mark and a picture take none.
    color?: keyof typeof tileColors;
  };

// What stands at the start of an item: a bare mark, a mark in a tile, an Avatar of 40 pixels or
// a picture. A mark is hidden from a screen reader, because the words beside it say what the
// row is; an Avatar there is given no name, for the same reason, and a picture that only shows
// is hidden by its caller.
export const ItemMedia = function ItemMedia({
  className,
  variant,
  color,
  ...props
}: ItemMediaProps) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant ?? "default"}
      className={classNames(
        itemMediaVariants({
          variant,
          color: variant === "tile" ? (color ?? "electric-blue") : undefined,
        }),
        className,
      )}
      {...props}
    />
  );
};

export type ItemContentProps = ClassNamed<ComponentProps<"div">>;

// The words of an item: its title, and its description close under it, with no room between
// the two lines. The column takes the room that the media and the end leave, and its words
// wrap.
export const ItemContent = function ItemContent({
  className,
  ...props
}: ItemContentProps) {
  return (
    <div
      data-slot="item-content"
      className={classNames(
        "flex min-w-0 flex-1 flex-col wrap-break-word",
        className,
      )}
      {...props}
    />
  );
};

// The heading tags a title can take.
const headings = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

export type ItemTitleProps = ClassNamed<ComponentProps<"p">> & {
  // Makes the title a real heading of this level, for a list that is part of the outline of the
  // page. Without it the title is a paragraph.
  level?: keyof typeof headings;
};

// The name of an item, in the body style at the semi-bold weight, in the ink, on a line of 20
// pixels, so it stands close over the line under it. It is a paragraph unless the caller gives
// it a `level`.
export const ItemTitle = function ItemTitle({
  className,
  level,
  ...props
}: ItemTitleProps) {
  const Element = level === undefined ? "p" : headings[level];
  return (
    <Element
      data-slot="item-title"
      className={classNames(
        "text-body leading-5 font-semi-bold text-ink",
        className,
      )}
      {...props}
    />
  );
};

export type ItemDescriptionProps = ClassNamed<ComponentProps<"p">>;

// The second line of an item, in the small style in the muted ink, right under the title. It
// wraps, with no clamp: a clamp hides words, and nothing tells a person how to read them.
export const ItemDescription = function ItemDescription({
  className,
  ...props
}: ItemDescriptionProps) {
  return (
    <p
      data-slot="item-description"
      className={classNames("text-small text-pretty text-muted-ink", className)}
      {...props}
    />
  );
};

export type ItemValueProps = ClassNamed<ComponentProps<"div">>;

// A value at the end of an item, in words, such as a due day or how large a file is: the small
// style in the muted ink, with figures of one width. On a linked row a chevron of 16 pixels
// follows it, and says the row opens. An icon in it is 16 pixels unless a `size-` class of its
// own says otherwise, the one way an icon of the package is sized, and it is never squeezed, as
// an icon in a button or in a row of a menu. It is no control, so it stands under the box of an
// `ItemLink`, and a press on it opens the row.
export const ItemValue = function ItemValue({
  className,
  ...props
}: ItemValueProps) {
  return (
    <div
      data-slot="item-value"
      className={classNames(
        `flex h-10 shrink-0 items-center gap-2 text-small whitespace-nowrap text-muted-ink tabular-nums ${besideWords} [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
        className,
      )}
      {...props}
    />
  );
};

export type ItemActionsProps = ClassNamed<ComponentProps<"div">>;

// The actions at the end of an item, 8 pixels apart, the main one last, or one control such as
// a Switch. They stand above the box of an `ItemLink`, so each one stays pressable on its own.
export const ItemActions = function ItemActions({
  className,
  ...props
}: ItemActionsProps) {
  return (
    <div
      data-slot="item-actions"
      className={classNames(
        `relative z-10 flex h-10 shrink-0 items-center gap-2 ${besideWords}`,
        className,
      )}
      {...props}
    />
  );
};

export type PropsForItemLink = ClassNamed<useRender.ComponentProps<"a">>;

// Makes the whole row pressable the right way: a real link that stands inside the title, with
// an unseen box that covers the row. Under the pointer the box takes the wash of the ink, and
// from the keyboard it takes the focus outline of the button, so both stand around the row and
// not around the words. The box reaches 12 pixels past the row at each side and keeps 4 pixels
// clear of the dashed lines, so 12 pixels of room stand around what the row holds on all four
// sides, and the words and the lines keep their place. The row that holds it must be an
// `Item`, which is the frame of the box. Buttons in `ItemActions` stand above the box and stay
// pressable. Never a `div` with a press handler. The outline of the link itself is off, because
// the box draws it. A caller sets `rel="noreferrer"` on a link that opens a new tab. A link of a
// router passes its element to `render`, such as `render={<NextLink href="/color" />}`.
export const ItemLink = function ItemLink({
  className,
  render,
  ...props
}: PropsForItemLink): ReactElement {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        className: classNames(
          "outline-hidden outline-focus after:absolute after:-inset-x-3 after:inset-y-1 after:rounded-control after:outline-focus after:transition-colors after:duration-motion hover:after:bg-ink/quiet focus-visible:after:outline-(length:--line-strong) motion-reduce:after:transition-none pointer-coarse:after:min-h-11",
          className,
        ),
      },
      props,
    ),
    state: { slot: "item-link" },
  });
};
