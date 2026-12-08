import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonVariants } from "./button.tsx";
import { IconChevron, IconMore } from "./icons.tsx";
import { stateForPaginationLink } from "./pagination-state.ts";

// A row of links to the pages of a long list, as plain markup: a named `nav`, a list and real
// links. The pieces stand in this order: the `Pagination` holds a `PaginationContent`, which
// holds a `PaginationItem` for each link, and each item holds a `PaginationLink`,
// `PaginationPrevious`, `PaginationNext` or `PaginationEllipsis`. The caller decides which page
// numbers show, and where the ellipsis stands: the part draws no range of its own.

// A page number is a square of 40 pixels, set in the body style with tabular figures, so the
// numbers keep one width. The links take the look of a button, which gives them the focus
// outline, the touch target of 44 pixels, and the press nudge.
const classesForPaginationLink = "text-body tabular-nums";

// Previous and next show a word from the phone width up. Below it the link is the square of a
// page number, with the chevron alone, and its `aria-label` names it, also when it is disabled.
// The chevron carries air in its box, so on its own side the room is one unit of space less.
const classesForWord = "phone:w-auto phone:gap-2";
const classesForPrevious = "phone:pr-5 phone:pl-4";
const classesForNext = "phone:pr-4 phone:pl-5";
const classesForText = "max-phone:hidden";

// The ellipsis is a box as large as a page number, with the three dots in the muted ink.
const classesForEllipsis =
  "flex size-10 items-center justify-center text-muted-ink [&_svg:not([class*='size-'])]:size-4";

export type PaginationProps = Omit<
  ClassNamed<ComponentProps<"nav">>,
  "aria-label"
> & {
  // The name of the navigation, which a screen reader says with the landmark. A page with two
  // paginations gives each its own.
  label?: string;
};

// The landmark of the pagination: a `nav` named by `label`, "Pagination" unless a caller says
// another. The links stand in the middle of its row.
export const Pagination = function Pagination({
  label = "Pagination",
  className,
  ...props
}: PaginationProps) {
  return (
    <nav
      data-slot="pagination"
      aria-label={label}
      className={classNames("flex w-full justify-center", className)}
      {...props}
    />
  );
};

export type PaginationContentProps = ClassNamed<ComponentProps<"ul">>;

// The list of the links. It wraps onto a second line when the links are more than its room, so
// the page never scrolls sideways.
export const PaginationContent = function PaginationContent({
  className,
  ...props
}: PaginationContentProps) {
  return (
    <ul
      data-slot="pagination-content"
      className={classNames(
        "flex flex-wrap items-center justify-center gap-1",
        className,
      )}
      {...props}
    />
  );
};

export type PaginationItemProps = ComponentProps<"li">;

// One item of the list: a link, previous, next or an ellipsis.
export const PaginationItem = function PaginationItem(
  props: PaginationItemProps,
) {
  return <li data-slot="pagination-item" {...props} />;
};

export type PropsForPaginationLink = ClassNamed<
  useRender.ComponentProps<"a">
> & {
  // The page the person is on: the filled look in Electric Blue, with `aria-current="page"`.
  isActive?: boolean;
};

// A link to one page, 40 pixels square: the ghost look of the button in the ink. The current
// page is the filled look in Electric Blue. A link without an `href` is disabled: it takes no
// focus and no press, and it is half as strong. It is a `span` with the role "link" and
// `aria-disabled`, so a screen reader says its name and that it is unavailable (the decision is
// in `pagination-state.ts`). A link of a router passes its element to `render`.
export const PaginationLink = function PaginationLink({
  isActive = false,
  className,
  render,
  href,
  ...props
}: PropsForPaginationLink) {
  const state = stateForPaginationLink({ href, render, isActive });
  return useRender({
    defaultTagName: state.tag,
    props: mergeProps<"a">(
      {
        href,
        "role": state.role,
        "aria-current": state.ariaCurrent,
        "aria-disabled": state.ariaDisabled,
        "className": classNames(
          buttonVariants({
            color: isActive ? "electric-blue" : "ink",
            variant: isActive ? "default" : "ghost",
            size: "icon",
          }),
          classesForPaginationLink,
          className,
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "pagination-link",
      active: isActive,
      disabled: state.isDisabled,
    },
  });
};

export type PropsForPaginationPrevious = PropsForPaginationLink & {
  // The word, which shows from the phone width up.
  text?: string;
  // The name of the link, which a screen reader says: it carries the whole name below the
  // phone width, where the word hides.
  label?: string;
};

// The link to the page before. From the phone width up it shows the chevron and a word, below
// it only the chevron. Without an `href` it is disabled, as on the first page.
export const PaginationPrevious = function PaginationPrevious({
  text = "Previous",
  label = "Previous page",
  className,
  ...props
}: PropsForPaginationPrevious) {
  return (
    <PaginationLink
      aria-label={label}
      className={classNames(classesForWord, classesForPrevious, className)}
      {...props}>
      <IconChevron className="rotate-180" data-icon="inline-start" />
      <span className={classesForText}>{text}</span>
    </PaginationLink>
  );
};

export type PropsForPaginationNext = PropsForPaginationPrevious;

// The link to the page after. From the phone width up it shows a word and the chevron, below it
// only the chevron. Without an `href` it is disabled, as on the last page.
export const PaginationNext = function PaginationNext({
  text = "Next",
  label = "Next page",
  className,
  ...props
}: PropsForPaginationNext) {
  return (
    <PaginationLink
      aria-label={label}
      className={classNames(classesForWord, classesForNext, className)}
      {...props}>
      <span className={classesForText}>{text}</span>
      <IconChevron data-icon="inline-end" />
    </PaginationLink>
  );
};

export type PaginationEllipsisProps = ClassNamed<ComponentProps<"span">> & {
  // The unseen name of the pages that were left out.
  label?: string;
};

// The pages that were left out of a long run, as three dots. A screen reader says `label`,
// "More pages" unless a caller says another. The caller decides which pages to leave out.
export const PaginationEllipsis = function PaginationEllipsis({
  label = "More pages",
  className,
  ...props
}: PaginationEllipsisProps) {
  return (
    <span
      data-slot="pagination-ellipsis"
      className={classNames(classesForEllipsis, className)}
      {...props}>
      <IconMore />
      <span className="sr-only">{label}</span>
    </span>
  );
};
