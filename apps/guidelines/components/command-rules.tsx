import { measuresForCommand as measures } from "@pcx.agency/design-system/measures/command";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the command already follows, with the keys read in Base UI's code. The owner sets the rules.
export const RulesForCommand = function RulesForCommand() {
  const { input, list, row, icon, dialog, motion } = measures;
  const rules = [
    "The command stands on Base UI's autocomplete, shown inline, and on the design system's Dialog. It needs no package of its own.",
    "Typing filters the rows. The words are found anywhere in the label or the keywords of an action, whatever their case or their accents, and the rows keep the order the caller gave them.",
    `The search is ${input.height} pixels tall, a row ${row.height}, and the list scrolls inside itself past ${list.height} pixels.`,
    `In its dialog the command is at most ${dialog.width} pixels wide, and its top stands one third down the window.`,
    `An icon at the start of a row is ${icon} pixels, in the muted ink, in its own column. A screen reader never hears it, so the words of the row name the action. Every row of a list has an icon, or none does.`,
    "The pointer moves the same highlight as the keys: a solid field in Electric Blue, never a second mark. The words, the icon and the keys of that row take the letters of that field.",
    "When nothing matches, a sentence takes the place of the rows, in the middle of their room, and a screen reader hears it.",
    `It fades and rises in ${motion} milliseconds. With reduced motion it only appears.`,
    "The focus stays in the search. The down and up arrow keys move the highlight through the rows, and past the last row it comes back to the first. Enter runs the highlighted action.",
    "Home and End move the caret to the start and the end of the search words, as in any field. Escape closes the dialog and gives the focus back where it was.",
    "The command binds no key. A caller that opens it with Control or Command with K binds that key itself, and a button opens it too.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the command already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
