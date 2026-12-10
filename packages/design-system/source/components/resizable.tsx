"use client";

import { useState } from "react";
import { Group, Panel, Separator, usePanelRef } from "react-resizable-panels";
import type {
  GroupProps,
  Layout,
  PanelImperativeHandle,
  PanelProps,
  SeparatorProps,
} from "react-resizable-panels";

import { classNames } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";

// Panels that a person makes wider or narrower by dragging the line between them, on
// `react-resizable-panels` 4.27.2. No other file of the design system names that package, so a
// page takes everything it needs from here: the three pieces, the types below and the hook.
// The part stores nothing. Where a layout must survive a visit, the page saves it from
// `onLayoutChanged` and gives it back, as a share of the group for each panel id, through
// `defaultLayout` of the group (a server page reads it from a cookie). The first paint then
// has the sizes of the last visit, and the page doesn't jump. Without a saved layout, each
// panel's `defaultSize` gives the first sizes, as a percentage in a string such as "30%".

// The layout of a group: the share of the group that each panel takes, by the id of the panel.
export type ResizableLayout = Layout;

// What a panel can be told to do from the outside: collapse, expand, resize, and say its size.
export type ResizableControls = PanelImperativeHandle;

// The hook that holds those controls. Give its value to `panelRef` of a panel, then call
// `collapse()` and `expand()` from a button. It is the package's own hook, under our name.
export const useResizableControls = usePanelRef;

// A line that takes a press has a box around it, and the package decides its size: the least a
// press must land within, each way, for a mouse and for a finger. A finger takes the touch
// target of the button, 44 pixels. Such a wide box reaches into the panels, so a button of a
// panel stands more than 22 pixels from the line, or a finger would start a drag.
const targetSizes = { coarse: 44, fine: 10 };

export type ResizableGroupProps = GroupProps;

// The box that holds the panels and the handles between them, side by side (the default) or
// stacked (`orientation="vertical"`). It takes the width and the height of the box it stands in,
// so that box needs a height. A group stacked below the tablet width gives its box a height of
// its own, because two panels side by side are too narrow on a phone. It clips what it holds,
// as the package draws it: the states of a handle stand on its grip, in the middle of the
// group, so nothing of a handle reaches past its ends. `disabled` stops every handle of the
// group. A group has no name of its own: the handles name themselves.
export const ResizableGroup = function ResizableGroup({
  disabled,
  resizeTargetMinimumSize = targetSizes,
  ...props
}: ResizableGroupProps) {
  return (
    <Group
      data-slot="resizable-group"
      data-disabled={disabled ? "" : undefined}
      disabled={disabled}
      resizeTargetMinimumSize={resizeTargetMinimumSize}
      {...props}
    />
  );
};

export type PropsForResizablePanel = PanelProps;

// One panel of a group. Its `className` reaches the box inside it, so the padding of a panel
// goes there. Sizes are a number in pixels, or a string with its unit, and a string with none
// is a percentage. Give every panel an `id` where a layout is saved, and a `minSize` at which
// its content still fits: a panel never scrolls on its own, because the bar of the browser in
// a narrow panel is noise, so what doesn't fit is cut. Content that is longer than any panel
// can be goes in a scroll area inside the panel. A panel that `collapsible` shrinks to
// `collapsedSize` when it is dragged past its `minSize`, and needs a button too, which calls
// `collapse()` and `expand()` of its controls. A panel with no room left shows nothing: its
// content stays in the HTML, but the eye, a screen reader and the Tab key pass it by.
export const ResizablePanel = function ResizablePanel({
  onResize,
  style,
  ...props
}: PropsForResizablePanel) {
  const [isEmpty, setIsEmpty] = useState(false);

  return (
    <Panel
      data-slot="resizable-panel"
      data-empty={isEmpty ? "" : undefined}
      onResize={(size, id, previous) => {
        setIsEmpty(size.inPixels < 1);
        onResize?.(size, id, previous);
      }}
      style={{
        overflow: "hidden",
        visibility: isEmpty ? "hidden" : undefined,
        ...style,
      }}
      {...props}
    />
  );
};

export type ResizableHandleProps = Omit<
  SeparatorProps,
  "aria-label" | "children"
> & {
  // The name of the handle for a screen reader: "Resize" and the name of the panel before it,
  // such as "Resize project list". A handle has none by default, and a caller must not forget
  // it: a handle with no name is read as a bare slider.
  label: string;
  // Whether the grip shows at rest, so a person sees there is something to hold. Without it
  // the grip shows only while the line is in use, so the focus still has a shape to stand
  // around. A screen reader passes it by.
  hasGrip?: boolean;
};

// The line between two panels: a hairline in the quiet line, from end to end of the group. It
// stays so in every state, so nothing runs into the round corner of the box around the group.
// The line takes the focus, but its outline is the grip's (see below), so it draws none.
const classesForHandle =
  "group/handle relative shrink-0 rounded-pill bg-line outline-none aria-[orientation=vertical]:w-(--line-hairline) aria-[orientation=horizontal]:h-(--line-hairline)";

// The grip carries the states, because it is the shape a person aims at: 4 by 32 pixels with
// round ends, in the middle of the line and 2 pixels before it, so its edges fall on whole
// pixels beside the hairline. Under the pointer and while dragged it turns Electric Blue and
// grows to 40 pixels along the line. With the focus it is blue too, and from the keyboard the
// outline of the button stands around it: `buttonClasses.focus`, worn by the grip because the
// line, its parent, is what takes the focus. A test holds the two alike. The color and the
// growth take 140 milliseconds, and with reduced motion they only appear.
const classesForGrip =
  "absolute rounded-pill bg-field-line outline-focus transition duration-motion motion-reduce:transition-none group-focus-visible/handle:outline-(length:--line-strong) group-focus-visible/handle:outline-offset-focus group-aria-[orientation=vertical]/handle:top-1/2 group-aria-[orientation=vertical]/handle:-left-0.5 group-aria-[orientation=vertical]/handle:h-8 group-aria-[orientation=vertical]/handle:w-1 group-aria-[orientation=vertical]/handle:-translate-y-1/2 group-aria-[orientation=horizontal]/handle:-top-0.5 group-aria-[orientation=horizontal]/handle:left-1/2 group-aria-[orientation=horizontal]/handle:h-1 group-aria-[orientation=horizontal]/handle:w-8 group-aria-[orientation=horizontal]/handle:-translate-x-1/2 group-data-[separator=hover]/handle:bg-electric-blue-ink group-data-[separator=active]/handle:bg-electric-blue-ink group-data-[separator=focus]/handle:bg-electric-blue-ink group-aria-[orientation=vertical]/handle:group-data-[separator=hover]/handle:scale-y-125 group-aria-[orientation=vertical]/handle:group-data-[separator=active]/handle:scale-y-125 group-aria-[orientation=horizontal]/handle:group-data-[separator=hover]/handle:scale-x-125 group-aria-[orientation=horizontal]/handle:group-data-[separator=active]/handle:scale-x-125";

// Beside a panel with no room left the line stands at the edge of the group, which clips, so
// the grip moves wholly into the panel that is open and stays whole there, to drag it back.
const classesForGripAtEdge =
  "aria-[orientation=vertical]:[[data-empty]+&>span]:left-0 aria-[orientation=vertical]:[&:has(+[data-empty])>span]:right-0 aria-[orientation=vertical]:[&:has(+[data-empty])>span]:left-auto aria-[orientation=horizontal]:[[data-empty]+&>span]:top-0 aria-[orientation=horizontal]:[&:has(+[data-empty])>span]:bottom-0 aria-[orientation=horizontal]:[&:has(+[data-empty])>span]:top-auto";

// A grip that a caller turned off fades in with the states and out at rest.
const classesForHiddenGrip =
  "opacity-0 group-focus-visible/handle:opacity-100 group-data-[separator=hover]/handle:opacity-100 group-data-[separator=active]/handle:opacity-100";

// A handle that can't be used is half as strong and takes no pointer, from its own
// `disabled` or from the group's, which marks itself the same way.
const classesForDisabled = `${buttonClasses.disabled} in-data-disabled:pointer-events-none in-data-disabled:opacity-50`;

// The line between two panels, with its grip. The package writes `data-separator` on it, as
// `inactive`, `hover`, `active` (while it is dragged), `focus` and `disabled`, and
// `aria-orientation` as `vertical` for a line between panels that stand side by side, and as
// `horizontal` between stacked ones. The classes read those two, and the focus from the
// keyboard.
//
// The line is a hairline, and the package widens the box that takes a press (see the targets
// above), so the part draws no box of its own for a finger. The handle can take the focus:
// the arrow keys move it, Home and End go to the least and the greatest size of the panel
// before it, Enter collapses or expands that panel where it is collapsible, and F6 moves the
// focus to the next handle of the group.
export const ResizableHandle = function ResizableHandle({
  className,
  disabled,
  hasGrip = false,
  label,
  ...props
}: ResizableHandleProps) {
  return (
    <Separator
      data-slot="resizable-handle"
      data-disabled={disabled ? "" : undefined}
      aria-label={label}
      className={classNames(
        classesForHandle,
        classesForGripAtEdge,
        classesForDisabled,
        className,
      )}
      disabled={disabled}
      {...props}>
      <span
        data-slot="resizable-grip"
        aria-hidden="true"
        className={classNames(
          classesForGrip,
          hasGrip ? undefined : classesForHiddenGrip,
        )}
      />
    </Separator>
  );
};
