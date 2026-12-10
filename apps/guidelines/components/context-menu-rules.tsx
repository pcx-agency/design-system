import { contextMenuMeasures as measures } from "@pcx-agency/design-system/measures/context-menu";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the context menu already follows. The owner sets the rules.
export const ContextMenuRules = function ContextMenuRules() {
  const { panel, row, longPress, longPressMove, windowRoom, motion } = measures;
  const rules = [
    "The rows are the rows of the Menu, the same parts: a row, a check, a dot, a label, a separator, a shortcut and an inner menu. Base UI's context menu has none of its own.",
    "The menu opens on a right-click, and on a press and hold on a touch screen. The area says so in words, because nothing else does.",
    "The menu is a shortcut for a pointer. Every action in it also stands elsewhere in the page, such as in a button that opens a Menu.",
    `The panel is the panel of the Menu: at least ${panel.minimumWidth} pixels wide, with ${panel.padding} pixels of padding, and ${windowRoom} pixels inside the window. A row is ${row.height} pixels tall.`,
    "The corner of the panel stands on the point that was pressed, to its right. Where the window has no room, the panel turns to the other side.",
    "A row that deletes is the Menu's deleting row, in the error ink. A disabled row is half as strong and takes no press.",
    `The panel moves and fades in ${motion} milliseconds. With reduced motion it only appears. It has no shadow.`,
    "The context menu binds no key of its own. Where the area takes the focus, the browser's own keys for a context menu open it: Shift with F10 and the Menu key.",
    "The arrow keys move between the rows, and Home and End go to the first and the last. A letter goes to the row that starts with it. Enter or Space chooses a row, and Escape closes the menu and returns the focus.",
    "The right arrow key opens an inner menu and the left arrow key closes it. A press outside closes the menu. A check or a dot keeps the menu open, and any other row closes it.",
    `A finger that stays for ${longPress} milliseconds opens the menu, and one that moves more than ${longPressMove} pixels gives the press up. The text in the area can't be selected on a touch screen, so a long press never starts a selection.`,
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the context menu already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
