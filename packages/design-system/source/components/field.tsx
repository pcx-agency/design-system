import { Field as PrimitiveField } from "@base-ui/react/field";
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { Form as FormPrimitive } from "@base-ui/react/form";
import { isValidElement, useId } from "react";
import type { ReactElement, ReactNode } from "react";

import { classNames } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { IconError, IconSuccess, IconWarning } from "./icons.tsx";
import { classesForLabel } from "./label.tsx";

export type StatusKey = "error" | "warning" | "success";

// The ink and the mark of each status. A message always draws both, and a word for a screen
// reader, so a status never leans on color alone.
export const statusLooks = {
  error: { ink: "text-error-ink", mark: IconError, word: "Error" },
  warning: { ink: "text-warning-ink", mark: IconWarning, word: "Warning" },
  success: { ink: "text-success-ink", mark: IconSuccess, word: "Success" },
} as const satisfies Record<
  StatusKey,
  { ink: string; mark: typeof IconError; word: string }
>;

export type LayoutForField = "stacked" | "inline" | "inline-end";

// The classes of each layout: the root, and where the label, the control and the lines under
// them stand. An inline control stands in a box one line of the label high, so it is centered
// on that line however many lines the label takes.
const layouts = {
  "stacked": {
    root: "flex min-w-0 flex-col gap-2",
    label: "",
    control: "",
    under: "",
  },
  "inline": {
    root: "grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1",
    label: "col-start-2 row-start-1",
    control:
      "col-start-1 row-start-1 flex h-(--text-small--line-height) items-center",
    under: "col-start-2",
  },
  "inline-end": {
    root: "grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1",
    label: "col-start-1 row-start-1",
    control:
      "col-start-2 row-start-1 flex h-(--text-small--line-height) items-center",
    under: "col-start-1",
  },
} as const satisfies Record<
  LayoutForField,
  { root: string; label: string; control: string; under: string }
>;

// The description under a control. A disabled field dims it with the label.
const descriptionClasses = classNames(
  buttonClasses.disabled,
  "text-small text-muted-ink",
);

// A message: the mark at its start, centered on the first line, then the words.
const messageClasses = classNames(
  buttonClasses.disabled,
  "flex gap-1.5 text-small",
);

// The mark at the start of a message, in a box one line high, so it is centered on the first
// line however many lines the words take.
const statusMark = function statusMark(status: StatusKey) {
  const Mark = statusLooks[status].mark;
  return (
    <span className="flex h-(--text-small--line-height) shrink-0 items-center">
      <Mark className="size-4" />
    </span>
  );
};

// The words of a message. The word of the status is read before them and is never seen: the
// mark says it to the eye.
const statusWords = function statusWords(status: StatusKey, words: ReactNode) {
  return (
    <div className="min-w-0">
      <span className="sr-only">{statusLooks[status].word}: </span>
      {words}
    </div>
  );
};

type MessagesProps = {
  status: StatusKey | undefined;
  message: ReactNode;
  placement: string;
};

// The message under a field or a fieldset. An error is Base UI's error, shown at all times,
// so the field is invalid and the message is tied to the control. A warning and a success are
// a description of the control. With no status, Base UI's error waits for the checks of the
// browser or of `validate`, and shows their words in the look of an error: the line around it
// shows only while it is there, and the control, marked invalid, says it is an error.
const Messages = function Messages({
  status,
  message,
  placement,
}: MessagesProps) {
  if (status === "error") {
    return message ? (
      <PrimitiveField.Error
        match
        data-slot="field-message"
        className={classNames(
          messageClasses,
          statusLooks.error.ink,
          placement,
        )}>
        {statusMark("error")}
        {statusWords("error", message)}
      </PrimitiveField.Error>
    ) : null;
  }
  if (status) {
    return message ? (
      <PrimitiveField.Description
        data-slot="field-message"
        render={<div />}
        className={classNames(
          messageClasses,
          statusLooks[status].ink,
          placement,
        )}>
        {statusMark(status)}
        {statusWords(status, message)}
      </PrimitiveField.Description>
    ) : null;
  }
  return (
    <div
      data-slot="field-checks"
      className={classNames(
        messageClasses,
        "hidden has-[>[data-slot=field-message]]:flex",
        statusLooks.error.ink,
        placement,
      )}>
      {statusMark("error")}
      <PrimitiveField.Error data-slot="field-message" className="min-w-0" />
    </div>
  );
};

export type PropsForField = Omit<
  PrimitiveField.Root.Props,
  "className" | "children" | "render"
> & {
  // The name of the control, always set. `hiddenLabel` keeps it for a screen reader only.
  label: ReactNode;
  hiddenLabel?: boolean;
  // A line under the control that helps to fill it in. It is shown at all times.
  description?: ReactNode;
  status?: StatusKey;
  message?: ReactNode;
  layout?: LayoutForField;
  // The control: an input, a multi-line input, a select, a check box, a switch or a slider.
  children: ReactNode;
  // Classes from outside win over the field's own.
  className?: string;
};

// One control with its label, its description and its message, on Base UI's field. The control
// is the child, and the field ties the three to it by itself: a press on the label reaches the
// control, and a screen reader reads them with it. A caller must not forget the `label`, even
// where it is hidden, and sets a status with `status` and `message`, never with classes. An
// error makes the field invalid. A warning and a success only describe it.
export const Field = function Field({
  label,
  hiddenLabel = false,
  description,
  status,
  message,
  layout = "stacked",
  invalid,
  className,
  children,
  ...props
}: PropsForField) {
  const place = layouts[layout];
  // The trigger of a select is a button, and a native label would pass a press to it and open
  // the list. So a control whose type is marked `nativeLabel = false`, as `Select` is, takes a
  // label that isn't a native one: a press on it moves the focus to the trigger, and the
  // trigger takes its name from it. The field reads the mark, so it never loads the select. A
  // caller who wraps `Select` in a component of their own sets the same mark on it.
  const isSelect =
    isValidElement(children) &&
    typeof children.type !== "string" &&
    (children.type as { nativeLabel?: boolean }).nativeLabel === false;
  return (
    <PrimitiveField.Root
      data-slot="field"
      data-layout={layout}
      data-status={status}
      invalid={status === "error" ? true : invalid}
      className={classNames(place.root, className)}
      {...props}>
      <PrimitiveField.Label
        data-slot="field-label"
        nativeLabel={!isSelect}
        render={isSelect ? <div /> : undefined}
        className={classNames(
          classesForLabel,
          place.label,
          hiddenLabel && "sr-only",
        )}>
        {label}
      </PrimitiveField.Label>
      {layout === "stacked" ? (
        children
      ) : (
        <div data-slot="field-control" className={place.control}>
          {children}
        </div>
      )}
      {description ? (
        <PrimitiveField.Description
          data-slot="field-description"
          className={classNames(descriptionClasses, place.under)}>
          {description}
        </PrimitiveField.Description>
      ) : null}
      <Messages status={status} message={message} placement={place.under} />
    </PrimitiveField.Root>
  );
};

export type FieldsetProps = Omit<
  FieldsetPrimitive.Root.Props,
  "className" | "children" | "render"
> & {
  legend: ReactNode;
  description?: ReactNode;
  status?: StatusKey;
  message?: ReactNode;
  disabled?: boolean;
  // A `RadioGroup`, given as an element with its props and no children, to be the fieldset
  // itself, so the group has one name and one status. The choices stay the children.
  group?: ReactElement;
  children: ReactNode;
  // Classes from outside win over the fieldset's own.
  className?: string;
};

// Fields that belong together under one legend, on Base UI's fieldset, or the choices of one
// group. A screen reader reads the legend as the name of the group, and its description with
// it. A status and a message stand for the whole group: the message is tied to every
// control in it. A group of radios passes its `RadioGroup` as `group`, so the group is the
// fieldset and is named once. A group of check boxes needs nothing more than its choices.
export const Fieldset = function Fieldset({
  legend,
  description,
  status,
  message,
  disabled,
  group,
  className,
  children,
  "aria-describedby": fromOutside,
  ...props
}: FieldsetProps) {
  const descriptionId = useId();
  // A description from outside joins the fieldset's own, and never takes its place.
  const described = [description ? descriptionId : undefined, fromOutside]
    .filter(Boolean)
    .join(" ");
  // The layout of the choices is read from the props of the group, never from a class of it,
  // so it holds whatever classes the group takes.
  const orientation = isValidElement<{ orientation?: string }>(group)
    ? group.props.orientation
    : undefined;
  const body = group
    ? orientation === "horizontal"
      ? "flex flex-row flex-wrap gap-x-6 gap-y-3"
      : "flex flex-col gap-3"
    : "flex flex-col gap-6 has-[>[data-slot=choice]]:gap-3";
  return (
    <PrimitiveField.Root
      data-slot="fieldset-group"
      data-status={status}
      invalid={status === "error" ? true : undefined}
      disabled={disabled}
      className="min-w-0">
      <FieldsetPrimitive.Root
        // A group keeps its own slot. A fieldset of its own is named for what it is.
        {...(group ? {} : { "data-slot": "fieldset" })}
        disabled={disabled}
        render={group}
        aria-describedby={described === "" ? undefined : described}
        className={classNames(
          "flex min-w-0 flex-col flex-nowrap gap-4",
          className,
        )}
        {...props}>
        <div className="flex flex-col gap-1">
          <FieldsetPrimitive.Legend
            data-slot="fieldset-legend"
            className={classNames(
              buttonClasses.disabled,
              "text-sub-heading text-ink",
            )}>
            {legend}
          </FieldsetPrimitive.Legend>
          {description ? (
            <p
              id={descriptionId}
              data-slot="fieldset-description"
              className="text-small text-muted-ink in-data-disabled:pointer-events-none in-data-disabled:opacity-50">
              {description}
            </p>
          ) : null}
        </div>
        <div data-slot="fieldset-body" className={body}>
          {children}
        </div>
        <Messages status={status} message={message} placement="" />
      </FieldsetPrimitive.Root>
    </PrimitiveField.Root>
  );
};

export type ChoiceProps = Omit<
  PrimitiveField.Item.Props,
  "className" | "children" | "render"
> & {
  label: ReactNode;
  description?: ReactNode;
  // The control: a `RadioGroupItem`, or a check box drawn by `Check`.
  children: ReactNode;
  // Classes from outside win over the choice's own.
  className?: string;
};

// One choice of a group, a radio or a check box, with its label and description beside it, on
// Base UI's field item. A press on the label reaches the control, and a screen reader reads the
// label and the description with it, then the message of the group. A caller puts it in a
// `Fieldset`, whose legend names the group.
export const Choice = function Choice({
  label,
  description,
  className,
  children,
  ...props
}: ChoiceProps) {
  const place = layouts.inline;
  return (
    <PrimitiveField.Item
      data-slot="choice"
      className={classNames(place.root, className)}
      {...props}>
      <PrimitiveField.Label
        data-slot="choice-label"
        className={classNames(classesForLabel, place.label)}>
        {label}
      </PrimitiveField.Label>
      <div data-slot="choice-control" className={place.control}>
        {children}
      </div>
      {description ? (
        <PrimitiveField.Description
          data-slot="choice-description"
          className={classNames(descriptionClasses, place.under)}>
          {description}
        </PrimitiveField.Description>
      ) : null}
    </PrimitiveField.Item>
  );
};

export type FormProps = Omit<FormPrimitive.Props, "className"> & {
  // Classes from outside win over the form's own.
  className?: string;
};

// A form on Base UI's form, for fields that check themselves. It turns off the bubbles of the
// browser, runs the checks of every field when it is sent, shows their words under each field
// in the look of an error, and moves the focus to the first field that is wrong. Without it,
// a field shows the browser's checks only in the browser's own bubble.
export const Form = function Form({ className, ...props }: FormProps) {
  return (
    <FormPrimitive
      data-slot="form"
      className={classNames("flex flex-col gap-6", className)}
      {...props}
    />
  );
};
