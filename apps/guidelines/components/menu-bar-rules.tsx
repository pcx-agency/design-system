import { menuBarMeasures as measures } from "@pcx-agency/design-system/measures/menu-bar";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the menu bar already follows. The owner sets the rules.
export const MenuBarRules = function MenuBarRules() {
  const { trigger, gap, wash, touch, panel, offset, windowRoom, motion } =
    measures;
  const rules = [
    "The bar is a menu bar named by its label, and each of its menus is the Menu: the same parts and the same rows. A trigger and a panel are the only parts the bar adds.",
    "On a phone a menu bar belongs in a Sheet or in one Menu, because its words wrap onto a second line and a wrapped bar is slow to use.",
    `A trigger is ${trigger.height} pixels tall, with ${gap} pixels between two triggers. The bar has no frame and no fill, and it wraps onto a second line where it has no room, so it never scrolls the page.`,
    `The panel is the panel of the Menu, at least ${panel.minimumWidth} pixels wide, with no shadow. It stands ${offset} pixels under its trigger, lined up with its start, and keeps ${windowRoom} pixels inside the window.`,
    `A trigger takes a wash of the ink at ${wash} percent under the pointer and while its menu is open.`,
    "A disabled trigger is half as strong and takes no press, so its menu never opens. A row that deletes is the Menu's deleting row, in the error ink.",
    `The panel moves and fades in ${motion} milliseconds. With reduced motion it only appears.`,
    "The left and right arrow keys move between the triggers, and the focus loops from the last to the first. Home and End go to the first trigger and the last.",
    "Enter, Space or the down arrow key opens the menu of a trigger and moves the focus to its first row. Escape closes the menu and returns the focus to its trigger.",
    "Before any menu is open, the pointer only washes a trigger. Once one is open, the pointer on another trigger opens that menu, and the left and right arrow keys inside a menu move to the one beside it.",
    "The keys at the end of a row are only shown. The bar binds no key, so the caller binds each one, and the row names it for a screen reader with `aria-keyshortcuts`.",
    `On a touch screen a trigger takes a press within ${touch} pixels each way.`,
    "While a menu is open, the page behind it takes no press and no scroll, and the bar stays within reach. For a bar inside an area that scrolls, the caller sets `modal` to false to turn this off.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the menu bar already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
