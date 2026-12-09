import { measuresForScroll as measures } from "@pcx-agency/design-system/measures/scroll-area";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the scroll area already follows. The owner sets the rules.
export const RulesForScroll = function RulesForScroll() {
  const { bar, thumb, motion, room } = measures;
  const rules = [
    "The viewport is the part that scrolls, so the wheel, a finger, the keys and a drag on the bar all move the same content. The native bar of the browser is hidden, and the bar of the part stands in its place.",
    `The area stands in one quiet line with the corner of a control, the line of a card, so a reader sees the window and where it ends. ${room} pixels of room stand inside the line, and the bar stands in that room, clear of the words.`,
    `A bar is a lane ${bar.width} pixels wide at the inner edge of the line, with a thumb of ${thumb.width} pixels inside it, which has round ends and is never shorter than ${thumb.minimum} pixels. The lane is wider than the thumb, so it is easy to hit.`,
    "Every other part that scrolls, such as the Command, the Side bar, a Dialog and the page itself, draws the same bar through the styles of the system, with no class of its own. Chrome, Edge and Safari draw the same lane, thumb and colors, and Firefox draws its own thin bar in the same colors.",
    `The thumb is a line of Slate at rest. It takes the ink under the pointer, while it is dragged and while the area scrolls, in ${motion} milliseconds. With reduced motion the color only changes.`,
    "The bar shows for as long as the content overflows, and it never hides, because a hidden bar tells no one there is more. Nothing fades at the edges of the area. Where the content fits, there is no bar.",
    "The caller gives the root a height, or a greatest height, with a class, and a width where the area scrolls sideways. Without one the area grows with its content and has nothing to scroll.",
    "The viewport is a named region, so a screen reader says what it holds. Its name is the label prop, which every area needs.",
    "While the content overflows, the viewport is a stop of the keyboard. Where it fits, the viewport stays out of the tab order. The bar is for a pointer and a finger only, and a screen reader passes it by.",
    "The arrow keys scroll the area by a step, Page Up and Page Down by a page, and Home and End go to its start and its end. The Space key scrolls down by a page. These are the keys of the browser itself.",
    "While the viewport has the focus, the outline of the Button stands around the line of the area, at the room and with the corner it has around a button. It never lies on the content, and the edge never cuts it.",
    "A scroll area inside another one makes two stops for the keyboard and traps the wheel in the inner one. A page keeps to one area at a time.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the scroll area already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
