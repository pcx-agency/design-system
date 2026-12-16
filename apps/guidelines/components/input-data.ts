// What the Input page says about the input. The classes themselves live with the part, in
// the design system.

import { inputMeasures } from "@pcx.agency/design-system/measures/input";

import { focusHeld } from "./focus-held";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

export { inputMeasures };

export type InputStatus = {
  key: "error" | "warning" | "success";
  name: string;
  // How a person sets it, as code.
  code: string;
  // What the line and the message say. The message is words and a mark: color is never alone.
  description: string;
  message: string;
};

export const inputStatuses: readonly InputStatus[] = [
  {
    key: "error",
    name: "Error",
    code: "aria-invalid",
    description:
      "The input takes aria-invalid, and its line turns to the ink of an error. A screen reader reads it as invalid.",
    message: "Enter a name for the project.",
  },
  {
    key: "warning",
    name: "Warning",
    code: 'data-status="warning"',
    description:
      "Any wrapper around the input takes data-status, and the line turns to the ink of a warning.",
    message: "Another project of the team has this name.",
  },
  {
    key: "success",
    name: "Success",
    code: 'data-status="success"',
    description:
      "The same wrapper with the other value, and the line turns to the ink of a success.",
    message: "No other project of the team has this name.",
  },
];

export type InputState = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the input in this state, so the state shows without the keyboard.
  held: string;
  isDisabled: boolean;
};

export const inputStates: readonly InputState[] = [
  {
    key: "rest",
    name: "Rest",
    description: `A line in Slate, the color of quiet lines, which reaches ${inWords(inputMeasures.lineContrast).toLowerCase()} to one against the ground in both themes. The placeholder takes the muted ink.`,
    code: "border-field-line",
    held: "",
    isDisabled: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, or when it is pressed, the strong line of the focus color stands around the input, outside its own line, so a status stays in sight under it.",
    code: "outline-focus",
    held: focusHeld,
    isDisabled: false,
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "It turns half as strong, takes no press and no focus, and its words can’t be changed.",
    code: "disabled",
    held: "",
    isDisabled: true,
  },
];

export type InputType = {
  key: string;
  name: string;
  // What a phone shows for it, as a full sentence.
  phone: string;
  label: string;
  placeholder: string;
};

const { name, contact, address, team, search } = projectStory;

export const inputTypes: readonly InputType[] = [
  {
    key: "text",
    name: "Text",
    phone: "A phone shows its letter keyboard, the one for any words.",
    label: name.label,
    placeholder: name.placeholder,
  },
  {
    key: "email",
    name: "Email",
    phone:
      "A phone shows the at sign and the dot beside the space bar, with no need to switch.",
    label: contact.label,
    placeholder: contact.placeholder,
  },
  {
    key: "url",
    name: "Address",
    phone: "A phone shows the slash, the dot and a key that adds .com.",
    label: address.label,
    placeholder: `${address.before}${address.value}${address.after}`,
  },
  {
    key: "number",
    name: "Number",
    phone:
      "A phone shows a pad of digits, with no letters to press by mistake.",
    label: team.label,
    placeholder: String(team.value),
  },
  {
    key: "search",
    name: "Search",
    phone:
      "A phone shows the letter keyboard, with a search key in place of the return key.",
    label: search.label,
    placeholder: search.placeholder,
  },
];
