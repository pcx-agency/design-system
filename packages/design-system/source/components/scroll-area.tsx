"use client";

import { ScrollArea as PrimitiveForScroll } from "@base-ui/react/scroll-area";
import type { ReactNode } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

// A bar is a lane at the inner edge of the frame: 12 pixels wide (or high), with the thumb in
// the middle of it, 4 pixels thick. The lane takes the pointer, so the thumb is easy to hit. Its
// room holds the thumb 4 pixels clear of the frame at its sides and at its ends too, so the
// thumb never runs into the round corner. Base UI places the lane at the edge, and sizes the
// thumb along it, inside that room.
const classesForBar =
  "group/bar flex touch-none p-1 select-none data-[orientation=vertical]:w-3 data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:flex-col";

// The thumb is a line with round ends in Slate, the color of quiet lines. It takes the ink under
// the pointer, while it is dragged and while the area scrolls, so a person on a touch screen,
// with no pointer to hover, sees it too.
const classesForThumb =
  "relative rounded-pill bg-field-line transition-colors duration-motion group-hover/bar:bg-ink group-active/bar:bg-ink data-scrolling:bg-ink motion-reduce:transition-none data-[orientation=vertical]:w-1 data-[orientation=horizontal]:h-1";

// The area is a window, so a reader sees where it starts and ends: one quiet line around it,
// the line of a card, with the corner of a control. The viewport takes the keyboard focus, but
// the outline of the button stands around the frame, the shape a person sees, at the Button's
// own room and with its corner. The viewport draws none of its own, so the outline never sits
// on the content or is cut by the edge. A link inside the content keeps its own outline.
const classesForArea = classNames(
  "relative min-w-0 rounded-control border border-line",
  "outline-focus has-[>[data-slot=scroll-area-viewport]:focus-visible]:outline-(length:--line-strong) has-[>[data-slot=scroll-area-viewport]:focus-visible]:outline-offset-focus",
);

// The viewport is the part that scrolls. The caller gives the root a height, or a greatest
// height, and the viewport fills it or stops at it, inside the frame and with its corner: the
// radius and the shape both, so what scrolls is cut by the squircle of the frame where the
// browser draws one, and not by a rounder corner.
const classesForViewport =
  "size-full max-h-[inherit] rounded-[inherit] [corner-shape:inherit] outline-none";

// The room inside the frame, around the content: 24 pixels, the room of a card. The bar stands
// in it, at the end edge and the bottom edge, so no word runs under the bar, and 12 pixels stay
// clear between the content and the lane of the bar.
const classesForContent = "p-6";

export type PropsForBarForScroll =
  ClassNamed<PrimitiveForScroll.Scrollbar.Props>;

// One bar of a scroll area, with its thumb. The area draws its bars itself, so a caller never
// places one. The bar shows while the content overflows, and it never hides: a hidden bar tells
// no one there is more. Base UI takes it out of the page while nothing overflows.
export const BarForScroll = function BarForScroll({
  className,
  orientation = "vertical",
  ...props
}: PropsForBarForScroll) {
  return (
    <PrimitiveForScroll.Scrollbar
      data-slot="scroll-area-bar"
      orientation={orientation}
      className={classNames(classesForBar, className)}
      {...props}>
      <PrimitiveForScroll.Thumb
        data-slot="scroll-area-thumb"
        className={classesForThumb}
      />
    </PrimitiveForScroll.Scrollbar>
  );
};

export type PropsForAreaForScroll = ClassNamed<
  Omit<PrimitiveForScroll.Root.Props, "children">
> & {
  // The name of the area for a screen reader, such as "Changes to Studio website". The
  // viewport is a named region, because Base UI makes it a stop of the keyboard whenever its
  // content overflows, and a stop with no name says nothing.
  label: string;
  // The way the content scrolls. It decides which bars are drawn: "both" draws the corner too.
  orientation?: "vertical" | "horizontal" | "both";
  children?: ReactNode;
};

// Content that is taller or wider than its room, which scrolls inside itself, on Base UI, in a
// frame with room inside it. The caller must give the root a height, or a greatest height,
// with a class (and a width for a sideways area), or the area grows with its content and never
// scrolls. Base UI makes the viewport a stop of the keyboard while the content overflows, and
// the arrow keys, Page Up, Page Down, Home and End scroll it. The area needs a `label`.
export const AreaForScroll = function AreaForScroll({
  className,
  label,
  orientation = "vertical",
  children,
  ...props
}: PropsForAreaForScroll) {
  return (
    <PrimitiveForScroll.Root
      data-slot="scroll-area"
      className={classNames(classesForArea, className)}
      {...props}>
      <PrimitiveForScroll.Viewport
        data-slot="scroll-area-viewport"
        role="region"
        aria-label={label}
        className={classesForViewport}>
        <PrimitiveForScroll.Content
          data-slot="scroll-area-content"
          className={classesForContent}>
          {children}
        </PrimitiveForScroll.Content>
      </PrimitiveForScroll.Viewport>
      {orientation === "horizontal" ? null : <BarForScroll />}
      {orientation === "vertical" ? null : (
        <BarForScroll orientation="horizontal" />
      )}
      <PrimitiveForScroll.Corner data-slot="scroll-area-corner" />
    </PrimitiveForScroll.Root>
  );
};
