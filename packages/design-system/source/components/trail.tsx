import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { IconMore } from "./icons.tsx";

// The pages above the current one, as a row of links in plain markup: a named `nav`, an
// ordered list and real links. ShadCN calls this part a breadcrumb. It carries what search
// engines and screen readers read as the way to a page, so it is built from its pieces and
// never from loose links. The pieces stand in this order: the `Trail` holds a `ListForTrail`,
// which holds an `ItemForTrail` for each step. A step is an `AnchorForTrail`, a `PageForTrail`
// (the last step, the current page) or an `EllipsisForTrail` for the steps left out. A
// `SeparatorForTrail` stands inside each item but the last.

// The steps stand in a line and wrap onto a second line when the trail is longer than its
// room, so the page never scrolls sideways. A long word breaks rather than overflows. On a
// touch screen the lines stand 24 pixels apart: a step is 20 pixels tall and its unseen box of
// 44 pixels would reach into the next line, so the two together make the 44 of the box and the
// boxes of two lines meet without overlapping.
const classesForList =
  "flex flex-wrap items-center gap-x-2 gap-y-1 pointer-coarse:gap-y-6 text-small wrap-break-word text-muted-ink";

// A step is as tall as a line of the small style. Its separator stands inside it, so a
// separator never stands alone at the start of a line when the trail wraps.
const classesForItem = "inline-flex min-h-5 items-center gap-2";

// A link is quiet in the muted ink, and takes the ink under the pointer. On a touch screen it
// takes a press within 44 pixels, with the unseen box of the button. It has the focus outline
// of the button. Both are the button's own classes.
const classesForLink = classNames(
  buttonClasses.touch,
  buttonClasses.focus,
  "rounded-control transition-colors duration-motion hover:text-ink motion-reduce:transition-none",
);

// The current page is the ink at the semi-bold weight. It is not a link.
const classesForPage = "font-semi-bold text-ink";

// The slash stands in the muted ink. The top bar of this website draws its slash fainter, at 60
// percent of that ink, beside words that are quiet already.
const classesForSeparator = "text-muted-ink select-none";

// The ellipsis is a box as tall as a step, with the three dots centered in it.
const classesForEllipsis =
  "flex size-5 items-center justify-center [&_svg:not([class*='size-'])]:size-4";

export type PropsForTrail = Omit<
  ClassNamed<ComponentProps<"nav">>,
  "aria-label"
> & {
  // The name of the trail, which a screen reader says with the landmark. A page with two trails
  // gives each its own.
  label?: string;
};

// The landmark of the trail: a `nav` named by `label`, "Trail" unless a caller says
// another. It draws nothing of its own.
export const Trail = function Trail({
  label = "Trail",
  ...props
}: PropsForTrail) {
  return <nav data-slot="trail" aria-label={label} {...props} />;
};

export type PropsForListForTrail = ClassNamed<ComponentProps<"ol">>;

// The ordered list of the steps. The order is the meaning of a trail, so it is an `ol`.
export const ListForTrail = function ListForTrail({
  className,
  ...props
}: PropsForListForTrail) {
  return (
    <ol
      data-slot="trail-list"
      className={classNames(classesForList, className)}
      {...props}
    />
  );
};

export type PropsForItemForTrail = ClassNamed<ComponentProps<"li">>;

// One step of the trail: a link, the current page or an ellipsis, with its separator after it.
export const ItemForTrail = function ItemForTrail({
  className,
  ...props
}: PropsForItemForTrail) {
  return (
    <li
      data-slot="trail-item"
      className={classNames(classesForItem, className)}
      {...props}
    />
  );
};

export type PropsForAnchorForTrail = ClassNamed<useRender.ComponentProps<"a">>;

// A step that goes to a page above the current one. It is a real link, so it needs an `href`.
// A link of a router passes its element to `render`, such as `render={<NextLink href="/" />}`.
export const AnchorForTrail = function AnchorForTrail({
  className,
  render,
  ...props
}: PropsForAnchorForTrail) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      { className: classNames(classesForLink, className) },
      props,
    ),
    render,
    state: { slot: "trail-link" },
  });
};

export type PropsForPageForTrail = ClassNamed<ComponentProps<"span">>;

// The last step: the page the person is on. It is not a link, because a link to the page
// itself would lead nowhere, and `aria-current="page"` tells a screen reader which step it is.
export const PageForTrail = function PageForTrail({
  className,
  ...props
}: PropsForPageForTrail) {
  return (
    <span
      data-slot="trail-page"
      aria-current="page"
      className={classNames(classesForPage, className)}
      {...props}
    />
  );
};

export type PropsForSeparatorForTrail = ClassNamed<ComponentProps<"span">>;

// The mark between two steps: a slash, unless the children say another. It means nothing that
// the words don't say already, so it is hidden from screen readers. It stands inside an item,
// after its link, and the last item has none.
export const SeparatorForTrail = function SeparatorForTrail({
  className,
  children = "/",
  ...props
}: PropsForSeparatorForTrail) {
  return (
    <span
      data-slot="trail-separator"
      aria-hidden="true"
      className={classNames(classesForSeparator, className)}
      {...props}>
      {children}
    </span>
  );
};

export type PropsForEllipsisForTrail = ClassNamed<ComponentProps<"span">> & {
  // The unseen name of the steps that were left out.
  label?: string;
};

// The steps that were left out of a long trail, as three dots. A screen reader says `label`,
// "More pages" unless a caller says another. The caller decides which steps to leave out.
export const EllipsisForTrail = function EllipsisForTrail({
  className,
  label = "More pages",
  ...props
}: PropsForEllipsisForTrail) {
  return (
    <span
      data-slot="trail-ellipsis"
      className={classNames(classesForEllipsis, className)}
      {...props}>
      <IconMore />
      <span className="sr-only">{label}</span>
    </span>
  );
};
