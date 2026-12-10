"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { createContext, useContext } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { Button } from "./button.tsx";
import { classesForDialog } from "./dialog-classes.ts";
import { IconClose } from "./icons.tsx";
import { closeButtonLook, layerClasses } from "./layer.ts";

// The dialog tells its content whether it is modal. A dialog that isn't fully modal, with `modal`
// set to `false` or to `"trap-focus"`, leaves the page free, so it draws no scrim. The Alert
// dialog reads the same context and provides `true`, because it is always modal.
export const DialogModality =
  createContext<DialogPrimitive.Root.Props["modal"]>(true);

export type DialogProps = DialogPrimitive.Root.Props;

// The dialog itself. It draws nothing: it holds whether the dialog is open, and its trigger and
// its content stand inside it. A dialog closes with Escape, with a press outside and with a
// `DialogClose`. To keep it open while work runs, hold `open` and close it yourself. It is
// modal by default. A dialog that is not modal draws no scrim and leaves the page free, so it
// suits only a figure that holds the dialog open.
export const Dialog = function Dialog({ modal = true, ...props }: DialogProps) {
  return (
    <DialogModality value={modal}>
      <DialogPrimitive.Root data-slot="dialog" modal={modal} {...props} />
    </DialogModality>
  );
};

export type DialogTriggerProps = DialogPrimitive.Trigger.Props;

// The element that opens the dialog. A trigger that is not a button passes its own element
// through `render`, such as a `Button`.
export const DialogTrigger = function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
};

// The widths of a dialog, named as the sizes of the Button are.
export type DialogWidth = keyof typeof classesForDialog.widths;

export type DialogContentProps = ClassNamed<DialogPrimitive.Popup.Props> & {
  // How wide the dialog stands at most: `"small"` for one short choice or one field, `"default"`
  // for a form, and `"large"` for a list or content that needs room.
  width?: DialogWidth;
  // The button that closes the dialog, in the corner. On by default.
  hasCloseButton?: boolean;
  // The name of that button for a screen reader.
  closeLabel?: string;
  // Where the dialog is drawn, if not at the end of the page. For a dialog held open in a figure.
  container?: DialogPrimitive.Portal.Props["container"];
};

// The surface that takes the page over, on the scrim: the solid ground and the strong line,
// in the middle of the window, with its head, its words and its actions inside. A dialog needs
// a `DialogTitle`, which is its name: without one it has no name for a screen reader. It is
// 448 pixels wide, or 384 or 640 where `width` says so, or the window less 16 pixels each side
// when the window is narrower, and it scrolls inside itself when it is taller than the window.
// Its first focus is the first thing a person can reach in it.
export const DialogContent = function DialogContent({
  className,
  children,
  width = "default",
  hasCloseButton = true,
  closeLabel = "Close",
  container,
  ...props
}: DialogContentProps) {
  const modal = useContext(DialogModality);
  return (
    <DialogPrimitive.Portal container={container}>
      {modal === true ? (
        <DialogPrimitive.Backdrop
          data-slot="dialog-scrim"
          className={layerClasses.scrim}
        />
      ) : null}
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        data-close-button={hasCloseButton ? "" : undefined}
        className={classNames(
          layerClasses.surface,
          classesForDialog.popup,
          classesForDialog.widths[width],
          classesForDialog.motion,
          className,
        )}
        {...props}>
        {children}
        {hasCloseButton ? (
          <DialogPrimitive.Close
            data-slot="dialog-close-button"
            aria-label={closeLabel}
            render={
              <Button {...closeButtonLook} className={layerClasses.close} />
            }>
            <IconClose />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
};

export type DialogHeaderProps = ComponentProps<"div">;

// The head of the dialog: its name, and the words under it. When the dialog has a close button,
// the head keeps 32 pixels clear at its end, so a long name never runs under the button.
export const DialogHeader = function DialogHeader({
  className,
  ...props
}: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={classNames(layerClasses.header, className)}
      {...props}
    />
  );
};

export type DialogTitleProps = ClassNamed<DialogPrimitive.Title.Props>;

// The name of the dialog, in the heading style. Base UI points the dialog at it, so a screen
// reader says it when the dialog opens.
export const DialogTitle = function DialogTitle({
  className,
  ...props
}: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={classNames(layerClasses.title, className)}
      {...props}
    />
  );
};

export type DialogDescriptionProps =
  ClassNamed<DialogPrimitive.Description.Props>;

// The words under the name, in the muted ink. Base UI points the dialog at them too.
export const DialogDescription = function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={classNames(layerClasses.description, className)}
      {...props}
    />
  );
};

export type DialogBodyProps = ComponentProps<"div">;

// The part of a long dialog that scrolls: a list or a text that is taller than the window. It
// stands between the head and the actions, which keep their place, so the name of the dialog,
// its close button and its actions stay in reach while a person reads. A dialog without a body
// still scrolls as a whole. The body takes the keyboard, so the arrow keys scroll it in every
// browser, and it shows the focus outline of the button. Where it holds a field or a link,
// give it `tabIndex={-1}`, so the first focus of the dialog is that field or that link.
export const DialogBody = function DialogBody({
  className,
  tabIndex = 0,
  ...props
}: DialogBodyProps) {
  return (
    <div
      data-slot="dialog-body"
      tabIndex={tabIndex}
      className={classNames(
        buttonClasses.focus,
        classesForDialog.body,
        className,
      )}
      {...props}
    />
  );
};

export type DialogFooterProps = ComponentProps<"div">;

// The actions, at the end, with the main one last, 32 pixels under what stands above them. On
// a phone they stack, the main one on top. The footer has no fill and no line. A second
// action, such as Cancel, is a `Button` in the ghost look and the ink color, so the main action
// is the one button with a fill.
export const DialogFooter = function DialogFooter({
  className,
  ...props
}: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={classNames(
        layerClasses.footer,
        classesForDialog.footer,
        className,
      )}
      {...props}
    />
  );
};

export type DialogCloseProps = DialogPrimitive.Close.Props;

// Anything that closes the dialog when it is pressed, such as a `Button` through `render`.
export const DialogClose = function DialogClose(props: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
};
