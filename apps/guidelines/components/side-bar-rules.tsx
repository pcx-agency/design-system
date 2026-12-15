import { sideBarMeasures as measures } from "@pcx.agency/design-system/measures/side-bar";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the side bar, in words.
export const SideBarRules = function SideBarRules() {
  const { width, room, row, large, groups, end, inner, wash, motion } =
    measures;
  const rules = [
    `The side bar is ${width.open} pixels wide, and ${width.narrowed} pixels narrowed to its icons. It keeps ${room} pixels of room inside at every side, a row is ${row.height} pixels tall, and ${groups} pixels part two groups.`,
    `A count, an action and a chevron share one box of ${end.box} pixels at the end of a row. The action shows under the pointer and with the focus, and always on a touch screen.`,
    `An inner list stands ${inner.depth} pixels deeper, behind a hairline under the icon above it. Its button says whether it is open, and Enter or Space opens and closes it.`,
    `The head and the foot hold a row of ${large.height} pixels, for the team and for the person. Each opens a Menu: the arrow keys walk it, and Escape closes it and returns the focus to the row.`,
    "Narrowed to icons, every row needs an icon, and a Hint names it. Labels, counts, actions and inner lists give way, and a row with an inner list opens the side bar again.",
    `The current page is the one row with a field at rest: a wash of Electric Blue at ${wash.current} percent, with its icon and its words in the ink of that blue.`,
    `Under the pointer a row takes a wash of the ink at ${wash.hover} percent in its own shape, never from edge to edge.`,
    `The width moves in ${motion} milliseconds, and a chevron turns as its list opens. Both jump with reduced motion.`,
    "Tab and Shift with Tab move between the rows and their actions, and a side bar that slides away takes no focus. With the shortcut on, Control or Command with B opens and closes the side bar, never while a person types.",
    "The edge of the side bar takes no press of its own: the trigger and the shortcut open and close it, so the keyboard reaches everything the pointer does.",
    "Its focus outline is the outline of the Button, just inside the edge of the row, because the side bar scrolls and an inner list clips.",
    "The side bar is a real `nav` with a name, and its rows are real links and buttons in the order of the focus. The current page says so with `aria-current`, and a group says its label.",
    "Below the tablet width the side bar is a Sheet at its side. Escape or a press outside closes it, a link closes it too, and the focus returns to the trigger.",
    "The part keeps no state of its own between visits. The caller keeps it from `onOpenChange`, reads it on the server and passes it as `defaultOpen`.",
    "A tool leads with a Side bar, and a website with a top bar. A screen never shows both, so a person has one place to look for the way.",
    "The Side bar suits a tool with many places that a person moves between all day. A website with a few pages and one action that sells takes a top bar with the Navigation menu.",
  ];

  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
