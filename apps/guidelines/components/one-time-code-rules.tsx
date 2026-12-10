import { oneTimeCodeMeasures as measures } from "./one-time-code-data";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the one-time code already follows. The owner sets the rules.
export const OneTimeCodeRules = function OneTimeCodeRules() {
  const { height, separator, lineContrast } = measures;
  const rules = [
    "The part stands on the one-time code field of Base UI. Each character is a real input, so a phone and a screen reader treat it as one.",
    `A character is as wide as it is tall, at ${height} pixels, the height of the Input and of the default button. It takes no size. The characters of a group stand edge on edge and share their lines, and only its two ends have the round corner of a control.`,
    "The digit is in the code font, centered, in digits of one width. The letters are never under 16 pixels, so a phone doesn't zoom the page.",
    `At rest the line is Slate, the color of quiet lines, and it reaches ${inWords(lineContrast).toLowerCase()} to one against the ground in both themes, as every line of a field must. An error turns it to the ink of an error, read from aria-invalid and data-invalid alike.`,
    "The first character takes its name from the label of the Field, and the part names every other one, such as Character 2 of 6, so a caller can't forget it.",
    `The separator is a line of ${separator} pixels in the quiet line, with round ends, and a screen reader passes it by.`,
    "The code shows its focus as one field: the outline of the button stands around the whole code while any character has the focus, and it never moves from one character to the next. The character under the keyboard shows the caret on a quiet field of the focus color.",
    "The characters are one stop in the tab order. The left and right arrows move between them, and with Control or Command they jump to the first character and to the next empty one.",
    "Home and the up arrow go to the first character. End and the down arrow go to the next empty one.",
    "Typing a digit fills the character and moves on. Backspace takes a character out and steps back, Delete takes it out and stays, and the digits after it close up. Control or Command with Backspace clears the whole code.",
    "A press on a character past the first empty one moves the focus to that empty one, so the code is always filled from the start.",
    "A pasted code, or a code a phone offers from a message, fills every character at once, from the first one, wherever the focus stands. Spaces and anything but digits fall away, and what is longer than the code is cut.",
    "A code of letters is set with validationType and inputMode, never with the number pad. A code of digits asks the phone for its number pad.",
    "A press takes the character itself and no more: the characters stand edge on edge, so a taller target would cover the next one.",
    "A disabled code is at half opacity and takes no press.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the one-time code already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
