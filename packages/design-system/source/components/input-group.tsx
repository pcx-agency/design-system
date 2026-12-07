"use client";

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";
import type { ComponentProps, MouseEvent } from "react";

import { classNames } from "../class-names.ts";

import { Button } from "./button.tsx";
import type { ButtonProps } from "./button.tsx";
import { Input, inputVariants } from "./input.tsx";
import type { InputProps } from "./input.tsx";

// What the group takes from `inputVariants`: the line, the corner, the heights, the letters, the
// status lines and the motion of a field. It also takes the classes that belong to a control
// itself, which do nothing on a `div`: the placeholder, the focus-visible and invalid looks of
// the control, and its side padding. The side padding is set to nothing here, because the
// control and the add-ons inside the group hold their own.
//
// The group draws what the control would draw, from what stands inside it:
// - The focus outline of the button, named at all times, and its line waits for the focus. It
//   goes around the whole group whenever the keyboard focus is inside it, on the control or on a
//   button, so the outline never covers only a part of the group.
// - The line in `error-ink` when the control is invalid: from the `data-invalid` that Base UI
//   sets where a field marks it, or from the `aria-invalid` a caller sets, as for an input. A
//   warning or a success comes from a `data-status` around the group, as it does for a field.
// - Half opacity, and no pointer events, when the control is disabled.
const groupLook =
  "group/input-group relative flex items-center px-0 has-[>[data-align=inline-start]]:[&>[data-slot=input-group-control]]:pl-2 has-[>[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pr-2 has-[:focus-visible]:outline-(length:--line-strong) has-[:focus-visible]:outline-offset-3 has-[[data-slot=input-group-control][aria-invalid=true]]:border-error-ink has-[[data-slot=input-group-control][data-invalid]]:border-error-ink has-[[data-slot=input-group-control]:disabled]:pointer-events-none has-[[data-slot=input-group-control]:disabled]:opacity-50 has-[[data-slot=input-group-control][data-disabled]]:pointer-events-none has-[[data-slot=input-group-control][data-disabled]]:opacity-50";

// The room at the side of the group, and the size of a mark, for each size. The add-ons read
// them, so each one is written once. The side room is the padding of the field, and a mark is 16
// pixels, and 20 in the large group.
const inputGroupSizes = {
  small:
    "[--input-group-mark:--spacing(4)] [--input-group-padding:--spacing(3)]",
  default:
    "[--input-group-mark:--spacing(4)] [--input-group-padding:--spacing(4)]",
  large:
    "[--input-group-mark:--spacing(5)] [--input-group-padding:--spacing(5)]",
} as const;

type InputGroupSize = keyof typeof inputGroupSizes;

// What the group hands to its parts: its size, and whether it is disabled, so the control, the
// buttons and the add-ons read one value.
const InputGroupContext = createContext<{
  size: InputGroupSize;
  isDisabled: boolean;
}>({ size: "default", isDisabled: false });

export type InputGroupProps = Omit<ComponentProps<"div">, "className"> & {
  size?: InputGroupSize;
  // Disables the group: it dims, it takes no press, and the input and every button inside are
  // disabled with it, so the keyboard doesn't reach them.
  disabled?: boolean;
  // Classes from outside win over the group's own.
  className?: string;
};

// One line around an input, and what stands beside it inside that line: a mark, a few words or
// a button. It is one control with things beside it, so it has no role of its own, and an
// `aria-label` on it names nothing. The input inside is named as any input is: by a `Label`
// with `for`, by a `Field` around the group, or by its own `aria-label`. The control is an
// `InputGroupInput`, and every add-on is an `InputGroupAddon`. A
// status other than an error goes on the element around the group, as `data-status="warning"`
// or `data-status="success"`. To disable the group, set `disabled` on it, not on the input
// alone: a button inside takes the state from the group. Inside a disabled `Field` the group
// takes `disabled` too: the input reads the state of the field, but a button of Base UI doesn't,
// so without it the button would still take the Tab key in a group that is dimmed.
export const InputGroup = function InputGroup({
  className,
  size = "default",
  disabled = false,
  ...props
}: InputGroupProps) {
  return (
    <InputGroupContext.Provider value={{ size, isDisabled: disabled }}>
      <div
        data-slot="input-group"
        data-size={size}
        data-disabled={disabled ? "" : undefined}
        className={classNames(
          inputVariants({ size }),
          groupLook,
          inputGroupSizes[size],
          className,
        )}
        {...props}
      />
    </InputGroupContext.Provider>
  );
};

// Where an add-on stands. A mark is quiet, in the muted ink, and its size comes from the group.
// An add-on that holds a button keeps three pixels around it, so the button stands 4 pixels
// from the edge of the line, which is the room the nested corner of the button counts on.
const inputGroupAddonVariants = cva(
  "flex shrink-0 cursor-text items-center justify-center gap-2 text-muted-ink select-none [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-(--input-group-mark)",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-(--input-group-padding) has-[>button]:pl-0.75",
        "inline-end":
          "order-last pr-(--input-group-padding) has-[>button]:pr-0.75",
      },
    },
  },
);

export type InputGroupAddonProps = Omit<ComponentProps<"div">, "className"> &
  VariantProps<typeof inputGroupAddonVariants> & {
    // Classes from outside win over the add-on's own.
    className?: string;
  };

// What stands beside the control, inside the line of the group. A press on it that doesn't land
// on a button moves the focus to the control, so the whole line is the field. The add-on must be
// a child of the group, because the group reads its place from it. It is placed by `align`, and
// not by its order in the markup. The default place is written here once: the group reads it
// from `data-align`, so the classes take it from here too.
export const InputGroupAddon = function InputGroupAddon({
  className,
  align = "inline-start",
  onClick,
  ...props
}: InputGroupAddonProps) {
  const focusControl = function focusControl(
    event: MouseEvent<HTMLDivElement>,
  ) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      (event.target as HTMLElement).closest("button") !== null
    ) {
      return;
    }
    event.currentTarget.parentElement
      ?.querySelector<HTMLElement>("[data-slot=input-group-control]")
      ?.focus();
  };

  return (
    // The add-on has no role of its own. The press only hands the focus to the control, which
    // the keyboard reaches without it.
    /* eslint-disable-next-line jsx-a11y/click-events-have-key-events,
      jsx-a11y/no-static-element-interactions */
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={classNames(inputGroupAddonVariants({ align }), className)}
      onClick={focusControl}
      {...props}
    />
  );
};

// What a button inside the group measures at each size of the group. The button is the
// button of the design system at a size that leaves room inside the line: 4 pixels from the edge
// of the line on each side. So it is 8 pixels shorter than the group, which is the size of the
// button one step down. The group is 32 pixels tall in the small size, and the smallest button
// is 32, so its button is cut to 24.
const inputGroupButtonSizes = {
  small: {
    text: { size: "small", className: "h-6 px-2" },
    icon: { size: "icon-small", className: "size-6" },
  },
  default: {
    text: { size: "small", className: "" },
    icon: { size: "icon-small", className: "" },
  },
  large: {
    text: { size: "default", className: "" },
    icon: { size: "icon", className: "" },
  },
} as const;

export type InputGroupButtonProps = Omit<ButtonProps, "size"> & {
  // A button with words is `text`, and one with only a mark is `icon`.
  size?: "text" | "icon";
};

// A button inside an add-on. It is the `Button` of the design system, quiet by default, with
// the corner of a shape that stands 4 pixels inside the corner of the line. A button with only a
// mark needs an `aria-label`. The corner is important, because the button names its own corner
// and a class from outside can't take its place.
//
// When the button has the keyboard focus, the group draws the outline around all of it, and the
// button draws a line of its own inside its edge, so it is plain that the button has the focus
// and not the input. The outline of a button stands outside it, where it would cross the line
// of the group, so here it stands inside. It takes the color of the letters of the button,
// which is read against any fill the button has.
export const InputGroupButton = function InputGroupButton({
  className,
  size = "text",
  variant = "secondary",
  type = "button",
  disabled = false,
  ...props
}: InputGroupButtonProps) {
  const { size: groupSize, isDisabled } = useContext(InputGroupContext);
  const measure = inputGroupButtonSizes[groupSize][size];
  return (
    <Button
      data-slot="input-group-button"
      type={type}
      variant={variant}
      size={measure.size}
      disabled={isDisabled || disabled}
      className={classNames(
        "rounded-control-in-1! outline-current! focus-visible:-outline-offset-2!",
        // The group dims everything inside it at once, so its own buttons don't dim again.
        isDisabled && "[&[data-slot][data-disabled]]:opacity-100",
        measure.className,
        className,
      )}
      {...props}
    />
  );
};

export type InputGroupTextProps = Omit<ComponentProps<"span">, "className"> & {
  // Classes from outside win over the text's own.
  className?: string;
};

// A few words of an add-on, such as a unit or the start of an address. They are quiet, and
// they take the size of the letters of the group.
export const InputGroupText = function InputGroupText({
  className,
  ...props
}: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={classNames(
        "flex items-center gap-2 text-muted-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--input-group-mark)",
        className,
      )}
      {...props}
    />
  );
};

// What the control of the group gives up, because the group draws it: the line, the corner, the
// height, the ground and the outline. The control fills the room that is left. A control that
// is disabled stays at full opacity, because the group dims everything inside it at once.
// `outline-none` has no variant on purpose: it sets the style of the outline, so the focus
// outline the field names stays hidden while the group draws its own.
const classesForControl =
  "h-full min-w-0 rounded-none border-0 bg-transparent outline-none disabled:opacity-100 [&[data-slot][data-disabled]]:opacity-100";

// The group gives the input its size, so the input takes none of its own.
export type InputGroupInputProps = Omit<InputProps, "size">;

// The input of the group. It is the `Input` of the design system, inside the line of the group.
// It needs a label, like any input: a `Label` with `for`, or an `aria-label`.
export const InputGroupInput = function InputGroupInput({
  className,
  disabled = false,
  ...props
}: InputGroupInputProps) {
  const { size, isDisabled } = useContext(InputGroupContext);
  return (
    <Input
      disabled={isDisabled || disabled}
      data-slot="input-group-control"
      size={size}
      className={classNames(classesForControl, className)}
      {...props}
    />
  );
};
