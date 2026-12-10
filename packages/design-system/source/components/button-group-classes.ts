// The look of the Button group, as classes, in a file with no "use client": a server component
// can call them, which it can't do with what a client module exports. The group reads them here.

import { cva } from "class-variance-authority";

// How a group joins what it holds. Each item keeps its own line, so the corner of every outer
// side stays the corner of a control, and the joined sides are made square. The line on the
// joined side is taken off the later item, so the line between two neighbors is drawn once and
// never doubles. An item that has a separator after it gives up its line on that side too,
// because the separator is the line there.
//
// A button that has the focus stands above its neighbors, so its outline is whole. A field in
// the group, an input or the trigger of a select, reads as one field with what is joined to it:
// when it has the focus, the group draws the outline around all of it, and the field draws
// none of its own, so the outline never covers only a part of the joined shape. The group
// has the corner of a control for that outline to follow. A button that is pressed stays in
// place, because the nudge of a button would break the joined line.
//
// The touch target is a trade. On a touch screen an item keeps its own width as its target in a
// row, so it never takes a press meant for its neighbor, and its target is still 44 pixels
// high. In a column it is the other way round: its own height, and 44 pixels wide.
//
// The group counts only its own items, which are the parts of the design system and carry
// `data-slot`. A menu opened from a button puts helper elements beside its trigger, and they
// carry none, so they never count as the last item or stand between an item and its separator.
//
// A group that holds groups doesn't join them: it keeps 8 pixels between them, and each one
// joins its own items.
//
const rowJoined =
  "flex-row not-has-[>[data-slot=button-group]]:[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:rounded-l-none not-has-[>[data-slot=button-group]]:[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:border-l-0 not-has-[>[data-slot=button-group]]:[&>[data-slot]:not(:nth-last-child(1_of_[data-slot]))]:rounded-r-none not-has-[>[data-slot=button-group]]:[&>[data-slot]:is(:has(+_[data-slot=button-group-separator]),:has(+_:not([data-slot])+_[data-slot=button-group-separator]),:has(+_:not([data-slot])+_:not([data-slot])+_[data-slot=button-group-separator]))]:border-r-0 [&>*]:pointer-coarse:after:min-w-0";

const columnJoined =
  "flex-col not-has-[>[data-slot=button-group]]:[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:rounded-t-none not-has-[>[data-slot=button-group]]:[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:border-t-0 not-has-[>[data-slot=button-group]]:[&>[data-slot]:not(:nth-last-child(1_of_[data-slot]))]:rounded-b-none not-has-[>[data-slot=button-group]]:[&>[data-slot]:is(:has(+_[data-slot=button-group-separator]),:has(+_:not([data-slot])+_[data-slot=button-group-separator]),:has(+_:not([data-slot])+_:not([data-slot])+_[data-slot=button-group-separator]))]:border-b-0 [&>*]:pointer-coarse:after:min-h-0";

// The direction a group runs when it names none: a row. It is written once, because the
// variants, the separators and `data-orientation` all read it.
export const defaultDirection = "horizontal";

// The look of a button group, as classes: how it joins its items in each direction. The
// component adds the outline it draws from a field inside it.
export const buttonGroupVariants = cva(
  "flex w-fit items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:focus-visible:relative [&>*]:focus-visible:z-10 [&>*]:active:translate-y-0! [&>input]:min-w-0",
  {
    variants: {
      orientation: {
        horizontal: rowJoined,
        vertical: columnJoined,
      },
    },
    defaultVariants: {
      orientation: defaultDirection,
    },
  },
);
