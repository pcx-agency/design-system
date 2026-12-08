"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { layerClasses } from "./layer.ts";

// A few words for a pointer or a keyboard, in a flat field of the ink. ShadCN and Base UI call
// this part a tooltip. It is never the only place where something stands: a touch screen never
// shows it, and a screen reader doesn't read it. A trigger with only an icon still needs its
// own `aria-label`.
export type HintProviderProps = TooltipPrimitive.Provider.Props;

// Groups the hints of a page, so that after one has shown, its neighbors open at once.
// It keeps Base UI's own delays, unless a caller passes `delay`, `closeDelay` or `timeout`.
// One at the top of the page is enough.
export const HintProvider = function HintProvider(props: HintProviderProps) {
  return <TooltipPrimitive.Provider {...props} />;
};

export type HintProps = TooltipPrimitive.Root.Props;

// The hint itself. It draws nothing: it holds whether the hint is open, and its trigger
// and its content stand inside it.
export const Hint = function Hint(props: HintProps) {
  return <TooltipPrimitive.Root data-slot="hint" {...props} />;
};

export type HintTriggerProps = TooltipPrimitive.Trigger.Props;

// The element the hint is about. A trigger that is not a button passes its own element
// through `render`, such as a Button. It opens for a pointer at rest and for the keyboard
// focus, and closes on Escape, on a press and when the pointer or the focus leaves.
export const HintTrigger = function HintTrigger(props: HintTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="hint-trigger" {...props} />;
};

export type HintContentProps = ClassNamed<TooltipPrimitive.Popup.Props> &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance"
  > &
  Pick<TooltipPrimitive.Portal.Props, "container">;

// The hint: the ink as a flat field with the ground as its letters, in the small style. It
// is 32 pixels tall for one line, at most 320 pixels wide, and sits 8 pixels from its trigger.
// In a window narrower than that it is as wide as the room the window leaves, so it never
// runs past the edge. It has no arrow and no line. Keep it to a few words. `container` moves it from the end of the
// page into another element, which must stand at a position of its own. `collisionAvoidance`
// says what the hint does where the window has no room: by default it turns to the other
// side, and a caller can hold it in place.
export const HintContent = function HintContent({
  align = "center",
  alignOffset = 0,
  side = "top",
  sideOffset = 8,
  collisionAvoidance,
  container,
  className,
  ...props
}: HintContentProps) {
  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPrimitive.Positioner
        className={layerClasses.positioner}
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={8}>
        <TooltipPrimitive.Popup
          data-slot="hint-content"
          className={classNames(
            layerClasses.motion,
            "block w-fit max-w-[min(--spacing(80),var(--available-width))] origin-(--transform-origin) rounded-control bg-ink px-3 py-1.5 text-small text-ground",
            className,
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
};
