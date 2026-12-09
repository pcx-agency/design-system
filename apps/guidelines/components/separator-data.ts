// What the separator page says about the separator. The classes themselves live with the
// separator, in the design system.

import type { SeparatorProps } from "@pcx-agency/design-system/components/separator";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { storyProjects } from "./project-story";

const { studio, coffee, clinic } = storyProjects;

export type SeparatorLook = {
  key: NonNullable<SeparatorProps["variant"]>;
  name: string;
  // The role the line takes.
  role: string;
  description: string;
};

export const separatorLooks: readonly SeparatorLook[] = [
  {
    key: "line",
    name: "Line",
    role: "line",
    description: "A solid hairline, between the items of a list.",
  },
  {
    key: "strong",
    name: "Strong",
    role: "strong-line",
    description: "A solid hairline that stands out, between two blocks.",
  },
  {
    key: "dash",
    name: "Dash",
    role: "strong-line",
    description:
      "A dashed hairline in the strong line. It reads lighter, because half of it is air.",
  },
];

// The projects of the list in each row of the variants, with the date each is due.
export const separatorProjects = [
  { name: studio.name, due: studio.due },
  { name: coffee.name, due: coffee.due },
  { name: clinic.name, due: clinic.due },
] as const;

// The actions of the small toolbar under the list, parted by vertical separators.
export const separatorActions = ["Open", "Share", "Archive"] as const;

// The steps of the launch checklist of the in-use example: each with who does it and when, and
// its state.
export const separatorSteps = [
  {
    name: "Check the page list",
    detail: `${editorName}, done on May 8`,
    state: "Done",
  },
  {
    name: "Review the home page",
    detail: `${nextEditorName}, due on May 12`,
    state: "In review",
  },
  {
    name: "Point the address to the website",
    detail: `${ownerName}, due on ${studio.due}`,
    state: "To do",
  },
] as const;
