"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";

import { classNames } from "../class-names.ts";

import {
  toggleBase,
  toggleColors,
  toggleField,
  toggleWash,
} from "./toggle.tsx";

// The look a group takes when it names none, for the group and for its items. It is written
// once, because the variants of both and the values the group hands to its items read it.
const defaultLook = { variant: "pill", size: "default" } as const;

// The container of a group. Its height is the button's, and the items stand inside its line.
// It takes the color, so its line and the dividers between joined items read the variables of
// that color, and the items inherit the same variables.
//
// The pill look is a hairline around items that are pills, with three pixels of room inside
// and 2 pixels between the items. The corner of a pill group is half the height of the group,
// in a row and in a column alike. A row is then a pill. A column is a rounded rectangle
// whose corners sit around the pill of its first and last item. The three values come from
// the spacing scale.
//
// The outline look is joined: a hairline stands between the items, and the first and the
// last item take the corners of the container themselves. Nothing cuts them off, so the touch
// target of an item can reach beyond the container. The utility `rounded-control` sets all
// four corners and the shape of a continuous corner, but an item rounds two of them. So the
// item names the shape itself, under the same variants. Where the browser can't draw it, the
// corners of both stay round and still match.
//
// Every look names the color of its own line, and the base names none.
export const toggleGroupVariants = cva(
  "inline-flex border data-[orientation=vertical]:flex-col",
  {
    variants: {
      color: toggleColors,
      variant: {
        pill: "gap-0.5 border-(color:--toggle-line) p-0.75",
        outline: "rounded-control border-(color:--toggle-line)",
      },
      // A column has the height of its items. A row has the height of the button.
      size: {
        small: "data-[orientation=horizontal]:h-8",
        default: "data-[orientation=horizontal]:h-10",
        large: "data-[orientation=horizontal]:h-12",
      },
    },
    compoundVariants: [
      { variant: "pill", size: "small", className: "rounded-[--spacing(4)]" },
      { variant: "pill", size: "default", className: "rounded-[--spacing(5)]" },
      { variant: "pill", size: "large", className: "rounded-[--spacing(6)]" },
    ],
    defaultVariants: {
      color: "ink",
      ...defaultLook,
    },
  },
);

// The item of a group. A pill item changes only its letters under the pointer, as the switch
// of the website does. A joined item takes the wash of ink too. In the pill look an item is
// 8 pixels shorter than its container: the hairline and the room inside take 4 pixels on each
// side. In the outline look a row of items fills the container, and an item of a column has
// the height of the button. A pressed pill has the ring around its fill, as in the button.
//
// The focus outline stays inside the group. A pill takes no offset, so the outline stands in
// the room around the item. A joined item sits against its neighbors and the corners of the
// container, so its outline stands inside it, 2 pixels in.
//
// On a touch screen the target of an item grows up and down only, because the items stand
// side by side. In a column it doesn't grow, because the items are stacked with 2 pixels or no
// room between them, so a taller target would cover its neighbor.
const toggleGroupItemVariants = cva(
  `${toggleBase} ${toggleField} focus-visible:z-10 group-data-[orientation=vertical]/toggle-group:pointer-coarse:after:min-h-0`,
  {
    variants: {
      variant: {
        pill: "rounded-pill border border-transparent data-pressed:border-ring focus-visible:outline-offset-0",
        outline: `rounded-none group-data-[orientation=horizontal]/toggle-group:first:rounded-l-[calc(var(--radius-control)-1px)] group-data-[orientation=horizontal]/toggle-group:first:[corner-shape:squircle] group-data-[orientation=horizontal]/toggle-group:last:rounded-r-[calc(var(--radius-control)-1px)] group-data-[orientation=horizontal]/toggle-group:last:[corner-shape:squircle] group-data-[orientation=vertical]/toggle-group:first:rounded-t-[calc(var(--radius-control)-1px)] group-data-[orientation=vertical]/toggle-group:first:[corner-shape:squircle] group-data-[orientation=vertical]/toggle-group:last:rounded-b-[calc(var(--radius-control)-1px)] group-data-[orientation=vertical]/toggle-group:last:[corner-shape:squircle] ${toggleWash} not-first:border-(color:--toggle-line) group-data-[orientation=horizontal]/toggle-group:not-first:border-l group-data-[orientation=vertical]/toggle-group:not-first:border-t focus-visible:-outline-offset-2`,
      },
      size: {
        small:
          "px-3 text-label tracking-normal [&_svg:not([class*='size-'])]:size-4",
        default: "px-4 text-small [&_svg:not([class*='size-'])]:size-4.5",
        large: "px-5 text-body [&_svg:not([class*='size-'])]:size-5",
      },
    },
    compoundVariants: [
      { variant: "pill", size: "small", className: "h-6" },
      { variant: "pill", size: "default", className: "h-8" },
      { variant: "pill", size: "large", className: "h-10" },
      {
        variant: "outline",
        size: "small",
        className: "group-data-[orientation=vertical]/toggle-group:h-8",
      },
      {
        variant: "outline",
        size: "default",
        className: "group-data-[orientation=vertical]/toggle-group:h-10",
      },
      {
        variant: "outline",
        size: "large",
        className: "group-data-[orientation=vertical]/toggle-group:h-12",
      },
    ],
    defaultVariants: defaultLook,
  },
);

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
// them with `multiple`. The group sets its `variant` and `size` for its items through context,
// and its `color` through variables, so they are set once. Every item needs a `value`, and a
// group of items with only icons needs an `aria-label` on each item, and a name on the group.
//
// With one choice, a second press on the item that is on turns it off, and the group ends with
// nothing chosen. A caller who needs exactly one choice keeps the last one in `onValueChange`:
// it stores the next value only when it isn't empty.
export const ToggleGroup = function ToggleGroup<Value extends string = string>({
  className,
  color,
  variant,
  size,
  children,
  ...props
}: ToggleGroupProps<Value>) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      className={classNames(
        "group/toggle-group",
        toggleGroupVariants({ color, variant, size }),
        className,
      )}
      {...props}>
      <ToggleGroupContext.Provider
        value={{
          variant: variant ?? defaultLook.variant,
          size: size ?? defaultLook.size,
        }}>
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
  const { variant, size } = useContext(ToggleGroupContext);
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={classNames(
        toggleGroupItemVariants({ variant, size }),
        className,
      )}
      {...props}
    />
  );
};
