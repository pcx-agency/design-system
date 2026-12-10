"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useContext } from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { classesForDialog } from "./dialog-classes.ts";
import { DialogModality } from "./dialog.tsx";
import { layerClasses } from "./layer.ts";

// The Alert dialog stands on the surface of the Dialog, which gives it its classes. It differs
// in three ways, all from Base UI: it has no close button, a press outside never closes it, and
// a screen reader says it is an alert dialog. A person must choose.

export type AlertDialogProps = AlertDialogPrimitive.Root.Props;

// The alert dialog itself. It draws nothing: it holds whether the dialog is open. It says it is
// modal to its content, so the scrim shows even inside a Dialog that isn't modal. To keep it
// open while work runs, hold `open` yourself and use a plain `Button` as the action, not an
// `AlertDialogAction`, which closes the dialog when it is pressed.
export const AlertDialog = function AlertDialog(props: AlertDialogProps) {
  return (
    <DialogModality value>
      <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
    </DialogModality>
  );
};

export type AlertDialogTriggerProps = AlertDialogPrimitive.Trigger.Props;

// The element that opens the alert dialog, such as a `Button` through `render`.
export const AlertDialogTrigger = function AlertDialogTrigger(
  props: AlertDialogTriggerProps,
) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
};

export type AlertDialogContentProps =
  ClassNamed<AlertDialogPrimitive.Popup.Props> & {
    // Where the dialog is drawn, if not at the end of the page. For a dialog held open in a figure.
    container?: AlertDialogPrimitive.Portal.Props["container"];
  };

// The surface of the Dialog with no close button. It needs an `AlertDialogTitle`, which is its
// name, and an `AlertDialogDescription`, which says what the choice means. Put the
// `AlertDialogCancel` first in the markup, so it takes the first focus: the safe choice.
export const AlertDialogContent = function AlertDialogContent({
  className,
  container,
  ...props
}: AlertDialogContentProps) {
  // An alert dialog is always modal, so `AlertDialog` provides `true` and its scrim shows. Only
  // a figure that holds the content open under a plain Dialog that isn't modal reads another
  // answer. Base UI's popup, title, description and close piece are the dialog's own objects,
  // so under that root they are a dialog's, not an alert dialog's.
  const modal = useContext(DialogModality);
  return (
    <AlertDialogPrimitive.Portal container={container}>
      {modal === true ? (
        <AlertDialogPrimitive.Backdrop
          data-slot="alert-dialog-scrim"
          className={layerClasses.scrim}
        />
      ) : null}
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        className={classNames(
          layerClasses.surface,
          classesForDialog.popup,
          classesForDialog.widths.default,
          classesForDialog.motion,
          className,
        )}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  );
};

export type AlertDialogHeaderProps = ComponentProps<"div">;

// The head of the alert dialog: its name, and the words under it.
export const AlertDialogHeader = function AlertDialogHeader({
  className,
  ...props
}: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={classNames(layerClasses.header, className)}
      {...props}
    />
  );
};

export type AlertDialogTitleProps =
  ClassNamed<AlertDialogPrimitive.Title.Props>;

// The name of the alert dialog, in the heading style.
export const AlertDialogTitle = function AlertDialogTitle({
  className,
  ...props
}: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={classNames(layerClasses.title, className)}
      {...props}
    />
  );
};

export type AlertDialogDescriptionProps =
  ClassNamed<AlertDialogPrimitive.Description.Props>;

// The words under the name, in the muted ink: what the choice does.
export const AlertDialogDescription = function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={classNames(layerClasses.description, className)}
      {...props}
    />
  );
};

export type AlertDialogFooterProps = ComponentProps<"div">;

// The actions, with the cancel first in the markup and the action last, 32 pixels under the
// words above them, as in the Dialog. At the end on a wide screen, and on top on a phone.
export const AlertDialogFooter = function AlertDialogFooter({
  className,
  ...props
}: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={classNames(
        layerClasses.footer,
        classesForDialog.footer,
        className,
      )}
      {...props}
    />
  );
};

export type AlertDialogActionProps = ClassNamed<
  Omit<AlertDialogPrimitive.Close.Props, "color">
> &
  Pick<ButtonProps, "color" | "variant">;

// The action the person chooses: a `Button` that closes the dialog when it is pressed, and
// takes the Button's `color` and `variant`. An action that deletes is
// `color="digital-pink"`. To keep the dialog open while work runs, hold `open` on the dialog
// and use a plain `Button` instead.
export const AlertDialogAction = function AlertDialogAction({
  color,
  variant,
  className,
  ...props
}: AlertDialogActionProps) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-action"
      render={<Button color={color} variant={variant} className={className} />}
      {...props}
    />
  );
};

export type PropsForAlertDialogCancel =
  ClassNamed<AlertDialogPrimitive.Close.Props>;

// The way out: a `Button` in the ghost look and the ink color that closes the dialog and
// changes nothing. It has no fill and no line, so the action beside it is the one button that
// stands out. Stand it first in the footer, so it takes the first focus.
export const AlertDialogCancel = function AlertDialogCancel({
  className,
  ...props
}: PropsForAlertDialogCancel) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      render={<Button variant="ghost" color="ink" className={className} />}
      {...props}
    />
  );
};
