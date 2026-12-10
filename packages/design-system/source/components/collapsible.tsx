"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

// A panel that opens and closes on Base UI, in parts: the collapsible holds the state, its
// trigger opens it, and its content is the panel. It has no look of its own: the caller draws
// everything, and the part only moves the height of the panel.

export type CollapsibleProps = CollapsiblePrimitive.Root.Props;

// The collapsible itself. It renders a `div` with no look: the trigger and the content stand
// inside it. Hold `open` to keep it under your control, or `defaultOpen` to start it open.
export const Collapsible = function Collapsible(props: CollapsibleProps) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
};

export type CollapsibleTriggerProps = CollapsiblePrimitive.Trigger.Props;

// The element that opens and closes the panel. It is a button, and any element can be it through
// `render`, such as a `Button`. A trigger that is not a button needs `nativeButton={false}`.
// While the panel is open it has `aria-expanded` and the data attribute `data-panel-open`.
export const CollapsibleTrigger = function CollapsibleTrigger(
  props: CollapsibleTriggerProps,
) {
  return (
    <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />
  );
};

export type CollapsibleContentProps =
  ClassNamed<CollapsiblePrimitive.Panel.Props> & {
    // The words of a closed panel stay in the HTML, so a search engine reads them and the find
    // bar of the browser opens the panel where it finds them. On by default. Turn it off for a
    // panel that holds something heavy, or something that must not be read while it is closed.
    // The Accordion sets this once on its root; here it stands on the panel itself.
    isWordsKept?: boolean;
  };

// The panel. Its height moves between nothing and its own height over 140 milliseconds, through
// the variable Base UI sets, and it stands still with reduced motion. The panel clips what
// overflows it while it moves and while it is open, so a focus outline at the very edge of its
// words is cut: give those words 8 pixels of room inside, and take it back outside so the words
// keep their place (`-mx-2 px-2` on the panel).
export const CollapsibleContent = function CollapsibleContent({
  className,
  isWordsKept = true,
  ...props
}: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      keepMounted={isWordsKept}
      hiddenUntilFound={isWordsKept}
      className={classNames(
        "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-motion data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
};
