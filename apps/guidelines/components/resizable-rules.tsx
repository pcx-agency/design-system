import { resizableMeasures as measures } from "@pcx-agency/design-system/measures/resizable";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the resizable already follows. The owner sets the rules.
export const ResizableRules = function ResizableRules() {
  const { grip, target, step, motion } = measures;
  const rules = [
    "The resizable stands on the `react-resizable-panels` package, version 4.27.2, which no other file of the design system names. The caller takes the group, the panel, the handle and the hook that holds a panel from the part.",
    "The line between two panels is a hairline in the quiet line in every state, so it never runs into the round corner of the frame. The grip in its middle carries the states, because it is the shape a person aims at.",
    `The grip is a short line, ${grip.thickness} by ${grip.length} pixels, with round ends in Slate, the line of a field. Under the pointer and while it is dragged it turns Electric Blue and grows to ${grip.grown} pixels.`,
    "A panel never scrolls on its own, so every panel keeps a smallest size at which its words still fit, and a panel with no room left shows nothing. A screen reader and the Tab key pass it by too.",
    "A disabled line is half as strong and takes no press. A disabled group does the same to every line in it, and the panels keep the sizes they have.",
    `The grip turns blue and grows in ${motion} milliseconds. With reduced motion it only changes.`,
    `The left and right arrow keys move a line between panels side by side, and the up and down arrow keys one between stacked panels. Each press moves it ${step} percent of the group, or to the next size the panel snaps to.`,
    "Home moves the line as far as the limits let the panel before it shrink, and End as far as they let it grow. Enter collapses that panel, or opens it again, where it collapses.",
    "A line stands in the order of the page, so the Tab key reaches it after the words of the panel before it. F6 moves the focus to the next line of the group, and Shift with F6 to the one before.",
    "A panel that collapses also has a button a person can see, because Enter works only on a line that has the focus. The button points at the panel it opens, and says whether that panel is open.",
    "A double click on a line gives the panel before it its first size again, or the panel after it where only that one has a first size.",
    "From the keyboard the grip turns blue. Its focus outline is the outline of the Button, around the grip and inside the frame. A handle without a grip at rest still shows one in these states, so the focus always has a shape.",
    "Every handle has a name, written as Resize and the name of the panel before it, because a screen reader would otherwise read a line with no purpose. The part asks for it, and a handle can't be drawn without one.",
    `The package widens the press box to ${target.fine} pixels for a mouse and ${target.coarse} for a finger, the touch target of the Button. A button in a panel stands more than ${target.coarse / 2} pixels from the line, or a finger would start a drag.`,
    "Every panel keeps a smallest size that a phone can hold. Below the tablet width the panels stand stacked in a frame of a fixed height, because two panels side by side are too narrow on a phone, and the page never scrolls sideways.",
    "The part stores nothing. A caller that keeps a layout saves it when a move ends and gives it back as the first layout of the group, read from a cookie on the server, so the first paint has the sizes of the last visit.",
    "Without a saved layout, a first size in percent can shift a little once the page has measured the panels.",
    "The words of a panel stay in the page whatever its size, and a panel that collapses keeps them in the HTML, so a search engine reads them.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the resizable already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
