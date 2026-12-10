"use client";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { createContext, useContext } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { Button } from "./button.tsx";
import { IconClose } from "./icons.tsx";
import { closeButtonLook, layerClasses } from "./layer.ts";

// A sheet is a dialog that stands at an edge of the window, on Base UI's dialog: the sheet holds
// the state, the trigger opens it, and the content is the surface, with a head, a body that
// scrolls when it is long, and a footer inside. It takes the page over: the focus moves in, the
// page stops scrolling, and Escape or a press on the scrim closes it. Give it a `SheetTitle`,
// or it has no name.

export type SheetSide = "top" | "right" | "bottom" | "left";

// The sheet tells its content whether it is modal. A sheet that isn't fully modal (`false` or
// `"trap-focus"`) draws no scrim, such as one held open in a figure.
const SheetModality = createContext<SheetPrimitive.Root.Props["modal"]>(true);

// The sizes of an edge surface, shared with the Drawer, which stands at the same edges. At the
// left or the right it is three quarters of the window wide and at most 384 pixels. At the top
// or the bottom it is never taller than the window less 64 pixels, and with snap points the
// Drawer is that tall. The room inside is 24 pixels, and a surface that reaches the bottom of
// the window keeps its last line clear of the home bar of a phone. One that reaches the top
// keeps its first line clear of the notch, on a page that draws under it (`viewport-fit=cover`).
//
// At the top or the bottom the surface is as wide as the window and at most 640 pixels, the
// width of the widest phone, and it stands in the middle of its edge. So on a wide window the
// surface is as wide as what it holds needs, the page shows at both sides of it, and no empty
// ground is left inside it. It has a line at each side. It reaches 1 pixel past each side of
// its window (`-inset-x-px`), so where it is as wide as the window those two lines stand out
// of sight, and a phone shows the surface from edge to edge as before. The automatic margins
// put it in the middle once the window is wider than it.
export const sheetClasses = {
  width: "w-3/4 max-w-96",
  height: "max-h-[calc(100dvh-(--spacing(16)))]",
  heightFull: "h-[calc(100dvh-(--spacing(16)))]",
  span: "-inset-x-px mx-auto max-w-160 border-x",
  room: "p-6",
  homeBar: "pb-[calc(--spacing(6)+env(safe-area-inset-bottom))]",
  notch: "pt-[calc(--spacing(6)+env(safe-area-inset-top))]",
} as const;

// Where the sheet stands for each side. At the left or the right it is the full height. At the
// top or the bottom it is as tall as what it holds, as wide as the window and at most 640
// pixels. The strong line runs along every edge that faces the page, and the corner of a
// control is on the two ends of the edge across from the window's, as on the Drawer. The two
// ends at the edge of the window stay square, as that edge is.
const classesForSide = {
  left: `inset-y-0 left-0 rounded-r-control border-r ${sheetClasses.width}`,
  right: `inset-y-0 right-0 rounded-l-control border-l ${sheetClasses.width}`,
  top: `top-0 rounded-b-control border-b ${sheetClasses.span} ${sheetClasses.height}`,
  bottom: `bottom-0 rounded-t-control border-t ${sheetClasses.span} ${sheetClasses.height}`,
} as const satisfies Record<SheetSide, string>;

// The room inside the sheet is 24 pixels, and more where the sheet reaches the home bar or the
// notch of a phone: at the bottom, at the top, and at the sides, which reach both.
const classesForRoom = {
  left: `${sheetClasses.room} ${sheetClasses.notch} ${sheetClasses.homeBar}`,
  right: `${sheetClasses.room} ${sheetClasses.notch} ${sheetClasses.homeBar}`,
  top: `${sheetClasses.room} ${sheetClasses.notch}`,
  bottom: `${sheetClasses.room} ${sheetClasses.homeBar}`,
} as const satisfies Record<SheetSide, string>;

// The sheet fades and moves in 16 pixels from its edge. With reduced motion it only appears.
const classesForMotion =
  "transition-[opacity,translate] duration-140 motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[side=right]:data-starting-style:translate-x-4 data-[side=right]:data-ending-style:translate-x-4 data-[side=left]:data-starting-style:-translate-x-4 data-[side=left]:data-ending-style:-translate-x-4 data-[side=bottom]:data-starting-style:translate-y-4 data-[side=bottom]:data-ending-style:translate-y-4 data-[side=top]:data-starting-style:-translate-y-4 data-[side=top]:data-ending-style:-translate-y-4";

export type SheetProps = SheetPrimitive.Root.Props;

// The sheet itself. It draws nothing: it holds whether the sheet is open, and its trigger and
// its content stand inside it. It is modal by default. A sheet that isn't fully modal (`false`
// or `"trap-focus"`) draws no scrim and leaves the page free, so it suits only a figure that
// holds the sheet open.
export const Sheet = function Sheet({ modal = true, ...props }: SheetProps) {
  return (
    <SheetModality value={modal}>
      <SheetPrimitive.Root data-slot="sheet" modal={modal} {...props} />
    </SheetModality>
  );
};

export type SheetTriggerProps = SheetPrimitive.Trigger.Props;

// The element that opens the sheet. A Button passes itself through `render`. The focus comes
// back to it when the sheet closes.
export const SheetTrigger = function SheetTrigger(props: SheetTriggerProps) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
};

export type SheetCloseProps = SheetPrimitive.Close.Props;

// An element that closes the sheet, such as Cancel in the footer. A Button passes itself
// through `render`.
export const SheetClose = function SheetClose(props: SheetCloseProps) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
};

export type SheetContentProps = ClassNamed<SheetPrimitive.Popup.Props> & {
  // The edge of the window the sheet stands at.
  side?: SheetSide;
  // The button with a cross in the top corner at the end.
  hasCloseButton?: boolean;
  // The name of that button, for a screen reader.
  closeLabel?: string;
  // The element the sheet is drawn into, instead of the end of the page. A figure that holds
  // the sheet open passes its own box, which must be the containing block of a fixed element.
  container?: SheetPrimitive.Portal.Props["container"];
};

// The surface of the sheet, drawn over the scrim at its edge: the solid ground, with the strong
// line and the corner on the edge that faces the page. Words longer than the window scroll in a
// `SheetBody`, so the head, the button that closes the sheet and the actions keep their place.
// A sheet without a body scrolls as a whole. The close button stands in the top corner at the
// end, and the head keeps clear of it.
export const SheetContent = function SheetContent({
  side = "right",
  hasCloseButton = true,
  closeLabel = "Close",
  container,
  className,
  children,
  ...props
}: SheetContentProps) {
  const modal = useContext(SheetModality);
  return (
    <SheetPrimitive.Portal container={container}>
      {modal === true ? (
        <SheetPrimitive.Backdrop
          data-slot="sheet-scrim"
          className={layerClasses.scrim}
        />
      ) : null}
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        data-close-button={hasCloseButton ? "" : undefined}
        className={classNames(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto overscroll-contain",
          layerClasses.surface,
          classesForSide[side],
          classesForRoom[side],
          classesForMotion,
          className,
        )}
        {...props}>
        {children}
        {hasCloseButton ? (
          <SheetPrimitive.Close
            data-slot="sheet-close-button"
            aria-label={closeLabel}
            render={
              <Button {...closeButtonLook} className={layerClasses.close} />
            }>
            <IconClose />
          </SheetPrimitive.Close>
        ) : null}
      </SheetPrimitive.Popup>
    </SheetPrimitive.Portal>
  );
};

export type SheetHeaderProps = ComponentProps<"div">;

// The head of the sheet: its name, and the words under it. With the button that closes the
// sheet, the head keeps 32 pixels clear at its end, so a long name never runs under it. The
// sheet says so with `data-close-button`, and the layer's head class does the rest.
export const SheetHeader = function SheetHeader({
  className,
  ...props
}: SheetHeaderProps) {
  return (
    <div
      data-slot="sheet-header"
      className={classNames(layerClasses.header, className)}
      {...props}
    />
  );
};

// The body keeps the height of what it holds, and gets smaller where the sheet has no more
// room: then it scrolls, and the head, the close button and the actions keep their place, as
// in the Dialog. It never takes `flex-1`: Safari on a phone gives a block that grows from
// nothing no height at all. It reaches both edges of the sheet, so its scroll bar stands on the
// edge and not over the words, and it keeps the padding of the sheet inside. A dashed line
// stands along its top and its bottom, so what scrolls ends on a line. Its focus outline is
// drawn 2 pixels inside it, where the sheet can't clip it.
const classesForBody =
  "-mx-6 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 dash-top-bottom focus-visible:-outline-offset-2";

export type SheetBodyProps = ComponentProps<"div">;

// The part of a long sheet that scrolls: a list or a text that is taller than the window. It
// stands between the head and the footer. The body takes the keyboard, so the arrow keys scroll
// it in every browser, and it shows the focus outline of the button. Where it holds a field or
// a link, give it `tabIndex={-1}`, so the first focus of the sheet is that field or that link.
export const SheetBody = function SheetBody({
  className,
  tabIndex = 0,
  ...props
}: SheetBodyProps) {
  return (
    <div
      data-slot="sheet-body"
      tabIndex={tabIndex}
      className={classNames(buttonClasses.focus, classesForBody, className)}
      {...props}
    />
  );
};

export type SheetFooterProps = ComponentProps<"div">;

// The actions of the sheet, at its foot: the main one last, and on a phone on top. In a sheet
// at the left or the right, the footer stands at the bottom of the window. It keeps 16 pixels
// of room of its own on top, so the actions stand at least 32 pixels under the last block, as
// they do in a dialog. A second action, such as Cancel or Close, is a ghost Button in the ink.
export const SheetFooter = function SheetFooter({
  className,
  ...props
}: SheetFooterProps) {
  return (
    <div
      data-slot="sheet-footer"
      className={classNames(layerClasses.footer, "mt-auto pt-4", className)}
      {...props}
    />
  );
};

export type SheetTitleProps = ClassNamed<SheetPrimitive.Title.Props>;

// The name of the sheet, in the heading style. It names the sheet for a screen reader too.
export const SheetTitle = function SheetTitle({
  className,
  ...props
}: SheetTitleProps) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={classNames(layerClasses.title, className)}
      {...props}
    />
  );
};

export type SheetDescriptionProps =
  ClassNamed<SheetPrimitive.Description.Props>;

// The words under the name, in the muted ink. A screen reader reads them as the description of
// the sheet.
export const SheetDescription = function SheetDescription({
  className,
  ...props
}: SheetDescriptionProps) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={classNames(layerClasses.description, className)}
      {...props}
    />
  );
};
