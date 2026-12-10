"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import { createContext, useContext, useMemo } from "react";

import { classNames } from "../class-names.ts";

import {
  defaultLook,
  toggleGroupItemVariants,
  toggleGroupVariants,
} from "./toggle-group-classes.ts";

// What the group hands to its items. The color isn't in it: the container sets the variables
// of the color, and the items inherit them.
type ToggleGroupLook = VariantProps<typeof toggleGroupItemVariants>;

const ToggleGroupContext = createContext<ToggleGroupLook>(defaultLook);

export type ToggleGroupProps<Value extends string = string> = Omit<
  ToggleGroupPrimitive.Props<Value>,
  "className" | "color"
> &
  VariantProps<typeof toggleGroupVariants> & {
    // Classes from outside win over the group's own.
    className?: string;
  };

// Toggles that belong together, on Base UI. One of them can be on at a time, or any number of
// them with `multiple`. The group sets its `variant` for its items through context, and its
// `color` through variables, so they are set once. Every item needs a `value`, and a group of
// items with only icons needs an `aria-label` on each item, and a name on the group.
//
// With one choice, a second press on the item that is on turns it off, and the group ends with
// nothing chosen. A caller who needs exactly one choice keeps the last one in `onValueChange`:
// it stores the next value only when it isn't empty.
export const ToggleGroup = function ToggleGroup<Value extends string = string>({
  className,
  color,
  variant,
  children,
  ...props
}: ToggleGroupProps<Value>) {
  // One object while the variant stays the same, so the items don't draw again for nothing.
  const look = useMemo(
    () => ({ variant: variant ?? defaultLook.variant }),
    [variant],
  );
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={classNames(
        "group/toggle-group",
        toggleGroupVariants({ color, variant }),
        className,
      )}
      {...props}>
      <ToggleGroupContext.Provider value={look}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
};

export type ToggleGroupItemProps = Omit<
  TogglePrimitive.Props,
  "className" | "value"
> & {
  // Base UI names the item by it, and logs an error for an item without one.
  value: string;
  // Classes from outside win over the item's own.
  className?: string;
};

// One toggle of a group. It takes its look from the group, and needs a `value`.
export const ToggleGroupItem = function ToggleGroupItem({
  className,
  ...props
}: ToggleGroupItemProps) {
  const { variant } = useContext(ToggleGroupContext);
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={classNames(toggleGroupItemVariants({ variant }), className)}
      {...props}
    />
  );
};
