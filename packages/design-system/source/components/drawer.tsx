"use client";

import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { createContext, useContext, useMemo } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { layerClasses } from "./layer.ts";
import { sheetClasses } from "./sheet-classes.ts";

// A drawer is a surface that comes in from an edge of the window and follows the finger, on
// Base UI's drawer: the drawer holds the state, the trigger opens it, and the content is the
// surface. A swipe toward its edge closes it, and so do Escape, a press on the scrim and a
// `DrawerClose`. Put a `DrawerClose` in every drawer, for a person who can't swipe, and give it
// a `DrawerTitle`, or it has no name.
//
// The motion is written for Base UI. While a finger drags the drawer, Base UI writes its
// `transform` on the element itself and stops the transition. Between drags the classes
// write that `transform` from the variables of the swipe and of the snap point, so the drawer
// stands where the finger let it go and travels on from there. Only `transform` may move it:
// Base UI reads and writes that property, so the `translate` property would move it twice.

export type DrawerDirection = NonNullable<
  DrawerPrimitive.Root.Props["swipeDirection"]
>;

// The drawer tells its content whether it is modal, whether it snaps and which way it closes.
// A drawer that isn't fully modal (`false` or `"trap-focus"`) draws no scrim, such as one held
// open in a figure. A drawer with snap points takes its full height.
const DrawerOptions = createContext<{
  modal: DrawerPrimitive.Root.Props["modal"];
  hasSnapPoints: boolean;
  direction: DrawerDirection;
}>({ modal: true, hasSnapPoints: false, direction: "down" });

// Where the drawer stands for each direction it closes in, and how big it is. Down, it stands
// at the bottom; up, at the top: both are as wide as the window and at most 640 pixels, in the
// middle of the edge. Left or right, it is the full height. The sizes are the Sheet's
// (`sheetClasses`), which stands at the same edges. The strong line runs along every edge that
// faces the page, and the corner is on the two ends of the edge across from the window's.
const classesForEdge = {
  down: `bottom-0 rounded-t-control border-t ${sheetClasses.span} ${sheetClasses.height}`,
  up: `top-0 rounded-b-control border-b ${sheetClasses.span} ${sheetClasses.height}`,
  left: `inset-y-0 left-0 rounded-r-control border-r ${sheetClasses.width}`,
  right: `inset-y-0 right-0 rounded-l-control border-l ${sheetClasses.width}`,
} as const satisfies Record<DrawerDirection, string>;

// The room inside the drawer is 24 pixels, and more where the drawer reaches the home bar or
// the notch of a phone: at the bottom, at the top, and at the sides, which reach both.
const classesForRoom = {
  down: `${sheetClasses.room} ${sheetClasses.homeBar}`,
  up: `${sheetClasses.room} ${sheetClasses.notch}`,
  left: `${sheetClasses.room} ${sheetClasses.notch} ${sheetClasses.homeBar}`,
  right: `${sheetClasses.room} ${sheetClasses.notch} ${sheetClasses.homeBar}`,
} as const satisfies Record<DrawerDirection, string>;

// Beside the handle, the band of the handle is 16 pixels of the 24 of room on that edge, and
// the body keeps the other 8 inside its scroll box, so the focus outline of its first element,
// or of the close button of an upward drawer, is never cut off.
const classesForHandleRoom = {
  down: "pt-2",
  up: "pb-2",
  left: "",
  right: "",
} as const satisfies Record<DrawerDirection, string>;

// Where the drawer rests, and where it stands closed: beyond its edge by its own length and
// 2 pixels, so its line is out of sight too. At rest it follows the variables Base UI writes:
// the offset of the snap point and the movement of the last drag, on the axis of the drawer.
const classesForPlaces =
  "data-[swipe-direction=down]:[--drawer-rest:translate3d(0,calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)),0)] data-[swipe-direction=up]:[--drawer-rest:translate3d(0,calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)),0)] data-[swipe-direction=left]:[--drawer-rest:translate3d(var(--drawer-swipe-movement-x,0px),0,0)] data-[swipe-direction=right]:[--drawer-rest:translate3d(var(--drawer-swipe-movement-x,0px),0,0)] data-[swipe-direction=down]:[--drawer-away:translate3d(0,calc(100%+2px),0)] data-[swipe-direction=up]:[--drawer-away:translate3d(0,calc(-100%-2px),0)] data-[swipe-direction=left]:[--drawer-away:translate3d(calc(-100%-2px),0,0)] data-[swipe-direction=right]:[--drawer-away:translate3d(calc(100%+2px),0,0)]";

// The drawer travels its own length in 280 milliseconds, slowing to a stop with no bounce.
// After a swipe it travels on as fast as the finger let it go: Base UI scales the time by the
// strength of the swipe. While a finger drags it, it moves with no delay. With reduced motion it
// only appears, and still follows the finger.
const classesForMotion =
  "transform-(--drawer-rest) transition-transform duration-slide ease-out motion-reduce:transition-none data-starting-style:transform-(--drawer-away) data-ending-style:transform-(--drawer-away) data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--transition-duration-slide))] data-swiping:duration-0";

// The scrim fades as the drawer is dragged toward its edge, and goes with the drawer at the
// same speed after a swipe.
const classesForScrimMotion =
  "opacity-[calc(1-var(--drawer-swipe-progress,0))] data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--transition-duration-slide))] data-swiping:duration-0";

// A drawer with snap points keeps its scrim at every snap point. Base UI counts the progress of
// a swipe from the full height, so at rest at half its height the drawer would stand on no scrim
// at all, with the page behind it as bright as before. Its scrim goes only as the drawer closes.
const classesForScrimKept =
  "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--transition-duration-slide))]";

// A band of the ground beyond the edge of the window, so a drag past the open place never shows
// the page under the drawer. At the top and the bottom the band carries the two side lines of
// the drawer on, so they never end in the air.
const classesForBleed =
  "after:pointer-events-none after:absolute after:border-strong-line after:bg-ground data-[swipe-direction=down]:after:-inset-x-px data-[swipe-direction=down]:after:top-full data-[swipe-direction=down]:after:h-12 data-[swipe-direction=down]:after:border-x data-[swipe-direction=up]:after:-inset-x-px data-[swipe-direction=up]:after:bottom-full data-[swipe-direction=up]:after:h-12 data-[swipe-direction=up]:after:border-x data-[swipe-direction=left]:after:inset-y-0 data-[swipe-direction=left]:after:right-full data-[swipe-direction=left]:after:w-12 data-[swipe-direction=right]:after:inset-y-0 data-[swipe-direction=right]:after:left-full data-[swipe-direction=right]:after:w-12";

export type DrawerProps = DrawerPrimitive.Root.Props;

// The drawer itself. It draws nothing: it holds whether the drawer is open, the direction a
// swipe closes it in (`swipeDirection`, down by default) and its snap points, and its trigger
// and its content stand inside it. Snap points work only for a drawer that closes up or down.
// A drawer that isn't fully modal (`false` or `"trap-focus"`) draws no scrim and leaves the page
// free, so it suits only a figure that holds the drawer open.
export const Drawer = function Drawer({
  modal = true,
  swipeDirection = "down",
  ...props
}: DrawerProps) {
  const hasSnapPoints = (props.snapPoints?.length ?? 0) > 0;
  // One object while the options stay the same, so the pieces that read them don't draw again.
  const options = useMemo(
    () => ({ modal, hasSnapPoints, direction: swipeDirection }),
    [modal, hasSnapPoints, swipeDirection],
  );
  return (
    <DrawerOptions value={options}>
      <DrawerPrimitive.Root
        data-slot="drawer"
        modal={modal}
        swipeDirection={swipeDirection}
        {...props}
      />
    </DrawerOptions>
  );
};

export type DrawerTriggerProps = DrawerPrimitive.Trigger.Props;

// The element that opens the drawer. A Button passes itself through `render`. The focus comes
// back to it when the drawer closes.
export const DrawerTrigger = function DrawerTrigger(props: DrawerTriggerProps) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
};

export type DrawerCloseProps = DrawerPrimitive.Close.Props;

// An element that closes the drawer, such as Close or Cancel in the footer. A Button passes
// itself through `render`. Every drawer needs one, for a person who can't swipe.
export const DrawerClose = function DrawerClose(props: DrawerCloseProps) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
};

export type DrawerContentProps = ClassNamed<DrawerPrimitive.Popup.Props> & {
  // The handle: a short line at the edge that faces the page, in a drawer at the top or the
  // bottom. It shows that the drawer can be dragged, and a mouse can drag it there.
  hasHandle?: boolean;
  // The element the drawer is drawn into, instead of the end of the page. A figure that holds
  // the drawer open passes its own box, which must be the containing block of a fixed element.
  container?: DrawerPrimitive.Portal.Props["container"];
};

// The surface of the drawer, over the scrim at its edge: the solid ground, with the strong line
// and the corner on the edge that faces the page. Its words scroll inside it. The focus moves to
// the surface itself when it opens, as Base UI does for a drawer.
export const DrawerContent = function DrawerContent({
  hasHandle = true,
  container,
  className,
  children,
  ...props
}: DrawerContentProps) {
  const { modal, hasSnapPoints, direction } = useContext(DrawerOptions);
  return (
    <DrawerPrimitive.Portal container={container}>
      {modal === true ? (
        <DrawerPrimitive.Backdrop
          data-slot="drawer-scrim"
          className={classNames(
            layerClasses.scrim,
            hasSnapPoints ? classesForScrimKept : classesForScrimMotion,
          )}
        />
      ) : null}
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        className="pointer-events-none fixed inset-0 z-50">
        <DrawerPrimitive.Popup
          data-slot="drawer-content"
          className={classNames(
            "group/drawer pointer-events-auto fixed flex flex-col select-none",
            layerClasses.surface,
            classesForEdge[direction],
            hasSnapPoints && (direction === "down" || direction === "up")
              ? sheetClasses.heightFull
              : "",
            classesForPlaces,
            classesForMotion,
            classesForBleed,
            className,
          )}
          {...props}>
          {hasHandle ? (
            <div
              data-slot="drawer-handle"
              aria-hidden="true"
              className="flex h-4 shrink-0 cursor-grab items-center justify-center group-data-[swipe-direction=left]/drawer:hidden group-data-[swipe-direction=right]/drawer:hidden group-data-[swipe-direction=up]/drawer:order-last active:cursor-grabbing">
              <span className="h-1 w-8 rounded-pill bg-strong-line" />
            </div>
          ) : null}
          <DrawerPrimitive.Content
            data-slot="drawer-body"
            // The body takes the corner of the drawer whole, its radius and its shape, so what
            // scrolls is cut by the squircle of the drawer and not by a rounder corner.
            className={classNames(
              "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain rounded-[inherit] select-text [corner-shape:inherit] group-data-swiping/drawer:select-none",
              classesForRoom[direction],
              hasHandle ? classesForHandleRoom[direction] : "",
            )}>
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPrimitive.Portal>
  );
};

export type DrawerHeaderProps = ComponentProps<"div">;

// The head of the drawer: its name, and the words under it.
export const DrawerHeader = function DrawerHeader({
  className,
  ...props
}: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={classNames(layerClasses.header, className)}
      {...props}
    />
  );
};

export type DrawerFooterProps = ComponentProps<"div">;

// The actions of the drawer, at its foot: the main one last, and on a phone on top. A
// `DrawerClose` stands here, so the drawer closes without a swipe. The footer keeps 16 pixels
// of room of its own on top, so the actions stand at least 32 pixels under the last block, as
// they do in a dialog. A second action, such as Cancel or Close, is a ghost Button in the ink.
export const DrawerFooter = function DrawerFooter({
  className,
  ...props
}: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={classNames(layerClasses.footer, "mt-auto pt-4", className)}
      {...props}
    />
  );
};

export type DrawerTitleProps = ClassNamed<DrawerPrimitive.Title.Props>;

// The name of the drawer, in the heading style. It names the drawer for a screen reader too.
export const DrawerTitle = function DrawerTitle({
  className,
  ...props
}: DrawerTitleProps) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={classNames(layerClasses.title, className)}
      {...props}
    />
  );
};

export type DrawerDescriptionProps =
  ClassNamed<DrawerPrimitive.Description.Props>;

// The words under the name, in the muted ink. A screen reader reads them as the description of
// the drawer.
export const DrawerDescription = function DrawerDescription({
  className,
  ...props
}: DrawerDescriptionProps) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={classNames(layerClasses.description, className)}
      {...props}
    />
  );
};
