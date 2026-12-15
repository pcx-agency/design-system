// What the Radio group page says about the radio group. The classes themselves live with the
// part, in the design system. The colors are the ones every part takes.

import { radioGroupMeasures as measures } from "@pcx.agency/design-system/measures/radio-group";

import { statesWhenDisabled } from "./disabled-states";
import { focusHeld } from "./focus-held";
import { colorsForMark } from "./part-colors";
import { editorName, nextEditorName } from "./project-people";
import { projectStory } from "./project-story";

export const radioGroupColors = colorsForMark("dot");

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
  { ...none, ...statesWhenDisabled.off },
  { ...none, ...statesWhenDisabled.on("dot"), isChosen: true },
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

// The rows of the sharing screen: the choices of the story, each with the second line of the
// story that says who finds the project. A row of this page has room for the whole team, so the
// team's row names what the two people of the story can open, which the story's line implies.
export const accessForRadioGroup = {
  ...projectStory.access,
  choices: projectStory.access.choices.map((choice) =>
    choice.value === "team"
      ? {
          ...choice,
          description: `${editorName} and ${nextEditorName} can open every page of it.`,
        }
      : choice,
  ),
};
