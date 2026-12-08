// What the Switch page says about the switch. The classes themselves live with the part, in the
// design system. The colors are the ones every part takes.

import { measuresForSwitch as measures } from "@pcx-agency/design-system/measures/switch";

import { focusHeld } from "./focus-held";
import { partColors } from "./part-colors";
import { editorName, nextEditorName } from "./project-people";
import { projectStory } from "./project-story";

export const colorsForSwitch = partColors;

export type StateForSwitch = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the switch in this state, so the state shows without a pointer.
  held: string;
  isOn: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
};

const none = {
  held: "",
  isOn: false,
  isDisabled: false,
  isInvalid: false,
};

export const statesForSwitch: readonly StateForSwitch[] = [
  {
    ...none,
    key: "off",
    name: "Off",
    description: `A clear track inside a line in the ink of its color, with a thumb in that ink at the start. Under the pointer the ground takes that ink at ${measures.wash} percent.`,
    code: "data-unchecked",
  },
  {
    ...none,
    key: "on",
    name: "On",
    description:
      "The track is its fill, with a line in the ink of its color. The thumb takes the ink of the fill and moves to the end. Under the pointer the fill is the strong one.",
    code: "data-checked",
    isOn: true,
  },
  {
    ...none,
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the track in the focus color, outside its own line.",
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
    description: "The same half strength, with its fill and its thumb.",
    code: "disabled",
    isDisabled: true,
    isOn: true,
  },
];

// A status never leans on color alone: the line, a mark and words carry it together.
export const statusesForSwitch: readonly ((typeof statesForSwitch)[number] & {
  message: string;
})[] = [
  {
    ...none,
    key: "error",
    name: "Error",
    description:
      "The whole switch takes the error color, on or off: its line and its thumb, and when it is on, its fill. No part of it keeps its own color. A mark and words say it too, because a color is never the only sign.",
    code: "aria-invalid",
    message: "Add a contact email before you turn this on.",
    isInvalid: true,
  },
];

// The rows of the settings screen: the two shared settings of the story and two more of the
// same project, each with a second line that says what it does. A switch takes hold at once.
const [summary, shared] = projectStory.settings;

export const settingsForSwitch = [
  {
    value: summary.value,
    label: summary.label,
    description: "Every Monday, a short note on what changed in the project.",
    isOn: true,
  },
  {
    value: shared.value,
    label: shared.label,
    description: `${editorName} and ${nextEditorName} find it in their own list.`,
    isOn: true,
  },
  {
    value: "comments",
    label: "Let clients comment on pages",
    description: "A client with the link can leave a note beside any page.",
    isOn: false,
  },
  {
    value: "approval",
    label: "Ask before a page goes live",
    description: "No page is published until the owner says yes.",
    isOn: false,
  },
] as const;
