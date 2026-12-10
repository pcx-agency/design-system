"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import type { ReactElement } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { IconChevron } from "./icons.tsx";

// A list of items that open and close on Base UI, in parts: the accordion holds the state, each
// item holds a trigger and a panel. The items are divided by the dashed hairline, with no line
// above the first or below the last.

export type AccordionProps = ClassNamed<AccordionPrimitive.Root.Props> & {
  // The words of a closed panel stay in the HTML, so a search engine reads them and the find
  // bar of the browser opens the panel where it finds them. On by default. Turn it off for
  // panels that hold something heavy, or something that must not be read while it is closed.
  isWordsKept?: boolean;
};

// The accordion. One item is open at a time; `multiple` lets many be open, and `value` or
// `defaultValue` hold the items that are open, by their `value`. Base UI gives the triggers no
// arrow keys: Tab moves from one trigger to the next, and Enter or Space opens or closes it.
export const Accordion = function Accordion({
  className,
  isWordsKept = true,
  ...props
}: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      keepMounted={isWordsKept}
      hiddenUntilFound={isWordsKept}
      className={classNames("flex w-full flex-col dash-between", className)}
      {...props}
    />
  );
};

export type AccordionItemProps = ClassNamed<AccordionPrimitive.Item.Props>;

// One question and its answer: a trigger and a panel. Give it a `value` when the accordion is
// held with `value` or `defaultValue`.
export const AccordionItem = function AccordionItem({
  className,
  ...props
}: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={classNames("w-full", className)}
      {...props}
    />
  );
};

// The heading tags a trigger can take.
const headings = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

export type AccordionTriggerProps =
  ClassNamed<AccordionPrimitive.Trigger.Props> & {
    // The level of the heading that holds the trigger, so the page keeps its outline. Third by
    // default: set the level one below the heading the accordion stands under.
    headingLevel?: keyof typeof headings;
  };

// The words of an item, as a button inside a real heading. It is the full width and at least 56
// pixels tall, in the sub-heading style. The chevron at the end points down, and up while the
// panel is open. Under the pointer the trigger has no fill: only the chevron takes the ink.
//
// The focus outline is rounded and stands inside the row, 4 pixels clear of the dashes above
// and below. So that it also stands clear of the words, the trigger reaches 16 pixels past
// them at each side and takes the same room inside (`-mx-4 px-4`): the words and the chevron
// keep their place, in line with the answer under them. The outline and the look of a
// disabled trigger are the button's own; only the offset of the outline is the trigger's.
export const AccordionTrigger = function AccordionTrigger({
  className,
  children,
  headingLevel = 3,
  ...props
}: AccordionTriggerProps) {
  const Heading = headings[headingLevel];
  return (
    <AccordionPrimitive.Header
      render={(headerProps): ReactElement => <Heading {...headerProps} />}
      data-slot="accordion-header"
      className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          buttonClasses.focus,
          buttonClasses.disabled,
          "group/accordion-trigger -mx-4 flex min-h-14 flex-1 items-center justify-between gap-4 rounded-control px-4 py-4 text-start text-sub-heading text-ink focus-visible:outline-offset-focus-in-6",
          className,
        )}
        {...props}>
        {children}
        <IconChevron
          data-slot="accordion-chevron"
          className="size-5 shrink-0 rotate-90 text-muted-ink group-hover/accordion-trigger:text-ink group-data-panel-open/accordion-trigger:-rotate-90 group-data-panel-open/accordion-trigger:text-ink"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
};

export type AccordionContentProps = ClassNamed<AccordionPrimitive.Panel.Props>;

// The answer of an item: the body style in the muted ink, with 16 pixels under it. Its height
// moves between nothing and its own height over 140 milliseconds, through the variable Base UI
// sets, and it stands still with reduced motion. A caller's class goes on the panel. The panel
// clips what overflows it, so it keeps 8 pixels of room inside at each side and takes them back
// outside (`-mx-2 px-2`): the outline of a link at the edge of a line of the answer shows, and
// the words and the dashes keep their place. The block inside breaks the words so that no word is
// left alone on the last line.
export const AccordionContent = function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={classNames(
        "-mx-2 h-(--accordion-panel-height) overflow-hidden px-2 text-body text-muted-ink transition-[height] duration-motion data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none",
        className,
      )}
      {...props}>
      <div className="pb-4 text-pretty">{children}</div>
    </AccordionPrimitive.Panel>
  );
};
