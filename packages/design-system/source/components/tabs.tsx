"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";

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

// What every list has, in either look. A list that is longer than its room scrolls inside
// itself, so the page never scrolls sideways. Vertical tabs stand in a column. Its bar is
// hidden in every browser: a thumb under the tabs would read as a second line of the current
// tab. The arrow keys still bring every tab into view.
const classesForList =
  "relative flex min-w-0 shrink-0 data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overflow-y-hidden data-[orientation=vertical]:flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

// The line look: the list stands on a hairline in the quiet line, at its end when the tabs are
// vertical. On a touch screen a row keeps 2 pixels of room above and below its tabs, so the
// unseen box of each tab, 44 pixels high, fits inside the list that clips it.
const classesForListLine =
  "data-[orientation=horizontal]:border-b data-[orientation=horizontal]:border-line data-[orientation=horizontal]:pointer-coarse:py-0.5 data-[orientation=vertical]:border-r data-[orientation=vertical]:border-line";

// The pill look is the one of the Toggle group, at the height of the button. It is a hairline
// in the quiet line around tabs that are pills, with three pixels of room inside and 2 pixels
// between the tabs. A row is 40 pixels tall, the height of the button. The corner is half that
// height, in a row and in a column alike, so a row is a pill, and a column is a rounded
// rectangle whose corners sit around the pill of its first and last tab. The list is as wide as
// its tabs, and never wider than its room, and it starts at the top of a column instead of
// stretching down beside its panel.
//
// The list is a layer of its own, so the pill of the current tab can stand behind the tabs
// and still in front of what is behind the list.
const classesForListPill =
  "isolate w-fit max-w-full self-start gap-0.5 rounded-[--spacing(5)] border border-line p-0.75 data-[orientation=horizontal]:h-10";

const tabsListVariants = cva(classesForList, {
  variants: {
    variant: { line: classesForListLine, pill: classesForListPill },
  },
  defaultVariants: { variant: "line" },
});

// The mark of the current tab, drawn by Base UI's indicator piece. It slides to the current
// tab by the position and the size that Base UI sets in its variables, and with reduced motion
// it only appears in its new place.
const classesForIndicator =
  "pointer-events-none absolute rounded-pill transition-[translate,width,height] duration-motion motion-reduce:transition-none";

// The line look: a line of 2 pixels, in Electric Blue, with round ends, as every line of the
// package that ends in the open has: the handle of the drawer and the track of the slider. A
// line over the hairline would be clipped by the scrolling list, so it stands on the hairline,
// inside the list.
const classesForIndicatorLine = "bg-electric-blue-ink";
const classesForIndicatorFlat =
  "data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:left-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--active-tab-width) data-[orientation=horizontal]:translate-x-(--active-tab-left)";
const classesForIndicatorVertical =
  "data-[orientation=vertical]:top-0 data-[orientation=vertical]:right-0 data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:translate-y-(--active-tab-top)";

// The pill look: a pill of the size of the current tab, in the fill of Electric Blue, with the
// ring around the fill, as a pressed toggle has. It stands behind the tabs, so their letters
// stay in front of it, and it takes no room, so it never moves them.
const classesForIndicatorPill =
  "top-0 left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) border border-ring bg-electric-blue-fill";

const tabsIndicatorVariants = cva(classesForIndicator, {
  variants: {
    variant: {
      line: `${classesForIndicatorLine} ${classesForIndicatorFlat} ${classesForIndicatorVertical}`,
      pill: classesForIndicatorPill,
    },
  },
  defaultVariants: { variant: "line" },
});

// A tab is set in the small style at the semi-bold weight, as a button is. It is quiet in the
// muted ink, and takes the ink under the pointer. On a touch screen it takes a press within 44
// pixels, with the unseen box of the button, except in a column: tabs that stand stacked
// don't grow, so the boxes never overlap. The list scrolls, so in a row it clips the box to
// its own height, and the line look keeps room for it. The touch box, the outline and the
// look of a disabled tab are the button's own; only the offset of the outline is the tab's.
const classesForTrigger = classNames(
  buttonClasses.touch,
  buttonClasses.focus,
  buttonClasses.disabled,
  "data-[orientation=vertical]:pointer-coarse:after:min-h-0 inline-flex shrink-0 items-center gap-2 px-4 text-small font-semi-bold whitespace-nowrap text-muted-ink transition-colors duration-motion select-none hover:text-ink data-[orientation=vertical]:justify-start data-[orientation=horizontal]:justify-center motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

// The line look: a tab is 40 pixels tall, and takes the ink when it is current. The focus
// outline stands inside the tab, because the scrolling list would clip one outside it, and it
// keeps clear of the line of the current tab.
const classesForTriggerLine =
  "h-10 rounded-control data-active:text-ink focus-visible:outline-offset-focus-in-4";

// The pill look: a tab is a pill, 32 pixels tall, 8 pixels under its list, as an item of the
// Toggle group is. The current tab takes the letters of the fill behind it, under the pointer
// too. The focus outline stands in the room around the tab, inside the list, which would clip
// it further out. It keeps one pixel off the tab, where the item of the Toggle group keeps none,
// because the focus color is Electric Blue too: an outline right on the pill of the current
// tab would melt into it. The pixel and the strong line together fill the room exactly.
const classesForTriggerPill =
  "h-8 rounded-pill data-active:text-electric-blue-fill-ink data-active:hover:text-electric-blue-fill-ink focus-visible:outline-offset-1";

const tabsTriggerVariants = cva(classesForTrigger, {
  variants: {
    variant: { line: classesForTriggerLine, pill: classesForTriggerPill },
  },
  defaultVariants: { variant: "line" },
});

// The look a list hands to its tabs. A list draws its own indicator, so only the tabs need it.
type TabsLook = NonNullable<VariantProps<typeof tabsListVariants>["variant"]>;

const ContextForTabsLook = createContext<TabsLook>("line");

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

export type TabsListProps = ClassNamed<TabsPrimitive.List.Props> &
  VariantProps<typeof tabsListVariants>;

// The row of tabs, or the column of them when the tabs are vertical. The arrow keys move the
// focus between the tabs, Home and End jump to the first and the last, and Enter or Space
// choose. `activateOnFocus` chooses on the arrow keys too. It draws the mark of the current
// tab: a line under it, or with `variant="pill"` a pill behind it.
//
// The list hands its look to its tabs through context, as the Toggle group does, so the
// look is set once, and every piece carries the classes of its own look and none of the other.
export const TabsList = function TabsList({
  className,
  variant,
  children,
  ...props
}: TabsListProps) {
  const look = variant ?? "line";
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={classNames(tabsListVariants({ variant: look }), className)}
      {...props}>
      <ContextForTabsLook.Provider value={look}>
        {children}
      </ContextForTabsLook.Provider>
      <TabsPrimitive.Indicator
        data-slot="tabs-indicator"
        className={classNames(tabsIndicatorVariants({ variant: look }))}
      />
    </TabsPrimitive.List>
  );
};

export type TabsTriggerProps = ClassNamed<TabsPrimitive.Tab.Props>;

// One tab. It needs a `value`, the one of its panel. A tab with only an icon needs an
// `aria-label`. A disabled tab is half as strong and takes no press. It takes its look from
// its list.
export const TabsTrigger = function TabsTrigger({
  className,
  ...props
}: TabsTriggerProps) {
  const look = useContext(ContextForTabsLook);
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={classNames(tabsTriggerVariants({ variant: look }), className)}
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
