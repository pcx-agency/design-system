"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { layerClasses } from "./layer.ts";

// A panel that opens beside its trigger and holds a little more than a menu does: a title,
// some words, a small form. ShadCN and Base UI call this part a popover. It is not modal: the
// page stays alive behind it, and a press outside, or Escape, closes it. Focus moves into it on
// open and returns to the trigger.

export type PopUpProps = PopoverPrimitive.Root.Props;

// The pop-up itself. It draws nothing: it holds whether the panel is open, and its trigger
// and its content stand inside it.
export const PopUp = function PopUp(props: PopUpProps) {
  return <PopoverPrimitive.Root data-slot="pop-up" {...props} />;
};

export type PopUpTriggerProps = PopoverPrimitive.Trigger.Props;

// The element that opens the pop-up. A trigger that is not a button passes its own element
// through `render`, such as a Button.
export const PopUpTrigger = function PopUpTrigger(props: PopUpTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="pop-up-trigger" {...props} />;
};

export type PopUpContentProps = ClassNamed<PopoverPrimitive.Popup.Props> &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance"
  > &
  Pick<PopoverPrimitive.Portal.Props, "container">;

// The panel of the pop-up: the panel of the menu, 288 pixels wide, with 16 pixels of room
// inside and 12 between its blocks. It sits 8 pixels from its trigger and keeps 8 pixels from
// the edge of the window. Base UI names it a dialog, and the name comes from a
// `PopUpTitle` inside it: a pop-up without one has no name. `container` moves it from the
// end of the page into another element, which must stand at a position of its own.
// `collisionAvoidance` says what the panel does where the window has no room: by default it
// turns to the other side, and a caller can hold it in place.
export const PopUpContent = function PopUpContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  collisionAvoidance,
  container,
  className,
  ...props
}: PopUpContentProps) {
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverPrimitive.Positioner
        className={layerClasses.positioner}
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={8}>
        <PopoverPrimitive.Popup
          data-slot="pop-up-content"
          className={classNames(
            layerClasses.panel,
            layerClasses.motion,
            "flex max-h-(--available-height) w-72 max-w-(--available-width) origin-(--transform-origin) flex-col gap-3 overflow-y-auto p-4 text-ink",
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
};

export type PopUpHeaderProps = ComponentProps<"div">;

// The head of the panel: its title and the words under it, 4 pixels apart.
export const PopUpHeader = function PopUpHeader({
  className,
  ...props
}: PopUpHeaderProps) {
  return (
    <div
      data-slot="pop-up-header"
      className={classNames("flex flex-col gap-1", className)}
      {...props}
    />
  );
};

export type PopUpTitleProps = ClassNamed<PopoverPrimitive.Title.Props>;

// The name of the pop-up, in the sub-heading style. It is a second-level heading unless the
// caller passes another element through `render`.
export const PopUpTitle = function PopUpTitle({
  className,
  ...props
}: PopUpTitleProps) {
  return (
    <PopoverPrimitive.Title
      data-slot="pop-up-title"
      className={classNames("text-sub-heading text-ink", className)}
      {...props}
    />
  );
};

export type PopUpDescriptionProps =
  ClassNamed<PopoverPrimitive.Description.Props>;

// The words under the title, in the small style and the muted ink, with no word left alone on
// the last line. Screen readers read them as the description of the pop-up.
export const PopUpDescription = function PopUpDescription({
  className,
  ...props
}: PopUpDescriptionProps) {
  return (
    <PopoverPrimitive.Description
      data-slot="pop-up-description"
      className={classNames("text-small text-pretty text-muted-ink", className)}
      {...props}
    />
  );
};

export type PopUpCloseProps = PopoverPrimitive.Close.Props;

// A button that closes the pop-up. It has no look of its own: a caller passes a Button through
// `render`. A pop-up that holds a form closes with it on a press of the button that saves.
export const PopUpClose = function PopUpClose(props: PopUpCloseProps) {
  return <PopoverPrimitive.Close data-slot="pop-up-close" {...props} />;
};
