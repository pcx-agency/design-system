import { RuleList } from "./rule-list";
import { Section } from "./section";

// The names of the parts: one in the text a person reads, and one in code.
const rules = [
  "In text: Pop-up, Hint, Trail, Key, Multi-line input, One-time code, Menu and Inner menu, and Check box, Combo box, Side bar and Menu bar in two words each. ShadCN’s own names for these parts never stand in a text a person reads.",
  "In code: `PopUp` in the file `pop-up`, `Check`, `MultiLineInput`, `ComboBox`, `SideBar`, `MenuBar`, `OneTimeCode` and `Key`.",
];

export const PartNames = function PartNames() {
  return (
    <Section
      id="names"
      title="Names of the parts"
      text="Each part keeps one name in the text a person reads, and one in code.">
      <RuleList rules={rules} />
    </Section>
  );
};
