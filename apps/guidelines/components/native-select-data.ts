// What the Native select pages say about the native select. The words are the story's. The
// statuses are the select's, so the two pages say the same.

import { projectPeople } from "./project-people";
import { projectStory } from "./project-story";
import type { SelectRow } from "./select-data";

export {
  selectStatuses as nativeSelectStatuses,
  typeItems,
  typeValue,
} from "./select-data";

export const nativeSelectStates: readonly SelectRow[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The value stands at the start, and the chevron at the end. The browser draws the list when it opens.",
    code: "appearance-none",
  },
  {
    key: "focus",
    name: "Focus",
    description: "From the keyboard, the strong line stands around the select.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The select stands at half strength, and it takes no press and no key.",
    code: "disabled",
  },
];

export type NativeSetting = {
  // The name of the setting, which is the label of its select.
  label: string;
  // One line under the name, on what the setting holds.
  description: string;
  // The value the setting starts on.
  value: string;
  // The rows of its list, where they are not the rows of the project type.
  choices?: readonly { value: string; label: string }[];
};

// The settings of one project in the In use block, one native select each. The type takes the
// rows of the story, and the owner takes the people of the sample project.
export const nativeSettings: readonly NativeSetting[] = [
  {
    label: projectStory.type.label,
    description: "What the team builds for the client, on the web or a phone.",
    value: "website",
  },
  {
    label: "Owner",
    description: "The person who answers to the client for the project.",
    value: projectPeople[0].name,
    choices: projectPeople.map((person) => ({
      value: person.name,
      label: person.name,
    })),
  },
  {
    label: "Stage",
    description: "Where the work stands this week, from the plan to launch.",
    value: "design",
    choices: [
      { value: "plan", label: "Plan" },
      { value: "design", label: "Design" },
      { value: "build", label: "Build" },
      { value: "review", label: "Review" },
      { value: "live", label: "Live" },
    ],
  },
];
