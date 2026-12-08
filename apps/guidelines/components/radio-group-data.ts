// What the Radio group page says about the radio group. The classes themselves live with the
// part, in the design system. The colors are the ones every part takes.

import { radioGroupMeasures as measures } from "@pcx-agency/design-system/measures/radio-group";

import { focusHeld } from "./focus-held";
import { partColors } from "./part-colors";
import { editorName, nextEditorName } from "./project-people";
import { projectStory } from "./project-story";

export const radioGroupColors = partColors;

export type RadioGroupState = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the item in this state, so the state shows without a pointer.
  held: string;
  isChosen: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
};

const none = {
  held: "",
  isChosen: false,
  isDisabled: false,
  isInvalid: false,
};

export const radioGroupStates: readonly RadioGroupState[] = [
  {
    ...none,
    key: "off",
    name: "Off",
    description: `A clear circle inside a line in the ink of its color. Under the pointer the ground takes that ink at ${measures.wash} percent.`,
    code: "data-unchecked",
  },
  {
    ...none,
    key: "on",
    name: "On",
    description:
      "The circle is its fill, with a line in the ink of its color and a dot in the ink of the fill. Under the pointer the fill is the strong one.",
    code: "data-checked",
    isChosen: true,
  },
  {
    ...none,
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the circle in the focus color, outside its own line. The arrow keys move it through the group.",
    code: "outline-focus",
    held: focusHeld,
  },
  {
    ...none,
    key: "disabled-off",
    name: "Disabled, off",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    isDisabled: true,
  },
  {
    ...none,
    key: "disabled-on",
    name: "Disabled, on",
    description: "The same half strength, with its fill and its dot.",
    code: "disabled",
    isDisabled: true,
    isChosen: true,
  },
];

// A status never leans on color alone: the line, a mark and words carry it together.
export const radioGroupStatuses: readonly ((typeof radioGroupStates)[number] & {
  message: string;
})[] = [
  {
    ...none,
    key: "error",
    name: "Error",
    description:
      "Every circle takes the error color whole, chosen or not: its line, and when it is chosen, its fill and its dot. It is set with aria-invalid on the group. A mark and words say it too.",
    code: "aria-invalid",
    message: "Choose who can see the project first.",
    isInvalid: true,
  },
];

// The rows of the sharing screen: the shared words of the story, each with a second line that
// says who finds the project.
const { access } = projectStory;

const whoFinds: Record<(typeof access.choices)[number]["value"], string> = {
  me: "Nobody but you can find the project.",
  team: `${editorName} and ${nextEditorName} can open every page of it.`,
  link: "A client opens the website without an account.",
};

export const accessForRadioGroup = {
  label: access.label,
  description: access.description,
  choices: access.choices.map((choice) => ({
    value: choice.value,
    label: choice.label,
    description: whoFinds[choice.value],
  })),
};
