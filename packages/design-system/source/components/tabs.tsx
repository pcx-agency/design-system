"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";

// The tabs divide one page into panels, of which one shows at a time. The tabs hold which one
// is current: the list holds the tabs, each tab picks a panel by its `value`, and each panel
// answers to the same `value`. Always give every tab a `value` of its own, and set
// `defaultValue` (or `value`) to a tab that isn't disabled. With more than one set of tabs on
// a page, name each list with an `aria-label`.

// The tabs stand above their panels, or beside them when `orientation` is "vertical".
const classesForTabs =
  "flex min-w-0 flex-col gap-4 data-[orientation=vertical]:flex-row data-[orientation=vertical]:gap-6";

// The list stands on a hairline in the quiet line, at its end when the tabs are upright. A
// list that is longer than its room scrolls inside itself, so the page never scrolls sideways.
const classesForList =
  "relative flex min-w-0 shrink-0 data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overflow-y-hidden data-[orientation=horizontal]:border-b data-[orientation=horizontal]:border-line data-[orientation=vertical]:flex-col data-[orientation=vertical]:border-r data-[orientation=vertical]:border-line [scrollbar-width:thin]";

// The line of the current tab, drawn by Base UI's indicator piece: 2 pixels, in Electric Blue,
// with round ends, as every line of the package that ends in the open has: the handle of the
// drawer and the track of the slider. It slides to the current tab by the position and the
// size that Base UI sets in its variables. A line over the hairline would be clipped by the
// scrolling list, so it stands on the hairline, inside the list.
const classesForIndicator =
  "pointer-events-none absolute rounded-pill bg-electric-blue-ink transition-[translate,width,height] duration-140 motion-reduce:transition-none";
const classesForIndicatorFlat =
  "data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:left-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--active-tab-width) data-[orientation=horizontal]:translate-x-(--active-tab-left)";
const classesForIndicatorUpright =
  "data-[orientation=vertical]:top-0 data-[orientation=vertical]:right-0 data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:translate-y-(--active-tab-top)";

// A tab is 40 pixels tall and set in the small style at the semi-bold weight, as a button is.
// It is quiet in the muted ink, and takes the ink when it is current or under the pointer. On a
// touch screen it takes a press within 44 pixels, with the unseen box of the button, except
// in a column: tabs that stand stacked don't grow, so the boxes never overlap. The flat list
// scrolls, so it clips the box to the height of the tab.
//
// The focus outline stands inside the tab, because the scrolling list would clip one outside
// it. It keeps clear of the line of the current tab. The touch box, the outline and the look
// of a disabled tab are the button's own; only the offset of the outline is the tab's.
const classesForTrigger = classNames(
  buttonClasses.touch,
  buttonClasses.focus,
  buttonClasses.disabled,
  "data-[orientation=vertical]:pointer-coarse:after:min-h-0 inline-flex h-10 shrink-0 items-center gap-2 rounded-control px-4 text-small font-semi-bold whitespace-nowrap text-muted-ink transition-colors duration-140 select-none hover:text-ink data-active:text-ink data-[orientation=vertical]:justify-start data-[orientation=horizontal]:justify-center focus-visible:-outline-offset-4 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

// A panel can take focus, because Base UI puts it in the tab order while it shows, so it
// has the focus outline of the button.
const classesForContent = classNames(
  buttonClasses.focus,
  "min-w-0 flex-1 rounded-control",
);

export type TabsProps = ClassNamed<TabsPrimitive.Root.Props>;

// The tabs themselves. It holds which tab is current, and stands its list above its panels, or
// beside them when `orientation` is "vertical". A tab needs a `value`, and so does its panel.
export const Tabs = function Tabs({ className, ...props }: TabsProps) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={classNames(classesForTabs, className)}
      {...props}
    />
  );
};

export type TabsListProps = ClassNamed<TabsPrimitive.List.Props>;

// The row of tabs, or the column of them when the tabs are upright. The arrow keys move the
// focus between the tabs, Home and End jump to the first and the last, and Enter or Space
// choose. `activateOnFocus` chooses on the arrow keys too. It draws the line of the current tab.
export const TabsList = function TabsList({
  className,
  children,
  ...props
}: TabsListProps) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={classNames(classesForList, className)}
      {...props}>
      {children}
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        className={classNames(
          classesForIndicator,
          classesForIndicatorFlat,
          classesForIndicatorUpright,
        )}
      />
    </TabsPrimitive.List>
  );
};

export type TabsTriggerProps = ClassNamed<TabsPrimitive.Tab.Props>;

// One tab. It needs a `value`, the one of its panel. A tab with only an icon needs an
// `aria-label`. A disabled tab is half as strong and takes no press.
export const TabsTrigger = function TabsTrigger({
  className,
  ...props
}: TabsTriggerProps) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={classNames(classesForTrigger, className)}
      {...props}
    />
  );
};

export type TabsContentProps = ClassNamed<
  Omit<TabsPrimitive.Panel.Props, "keepMounted">
> & {
  // The words of a panel that isn't current stay in the HTML, hidden, so a search engine reads
  // them. On by default. Turn it off for a panel that holds something heavy, or something that
  // must not be read while it is hidden. It is the same idea as in the Accordion and the
  // Collapsible, and it is set on the panel, as in the Collapsible. Base UI calls it
  // `keepMounted`, and the part passes it on.
  isWordsKept?: boolean;
};

// The panel of one tab. Its `value` is the one of its tab. A panel that isn't current stays in
// the HTML, hidden, unless `isWordsKept` is false: then it leaves the page while it isn't current.
export const TabsContent = function TabsContent({
  className,
  isWordsKept = true,
  ...props
}: TabsContentProps) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      keepMounted={isWordsKept}
      className={classNames(classesForContent, className)}
      {...props}
    />
  );
};
