// What the Hover card pages say about the hover card. The classes live with the part. Every
// word of an example is a plain word about an imaginary project, and every number comes from
// the measures of the part.

import type { PropsForContentForHoverCard } from "@pcx.agency/design-system/components/hover-card";
import { measuresForHoverCard as measures } from "@pcx.agency/design-system/measures/hover-card";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory, storyCounts, storyProjects } from "./project-story";
import { sampleAddress } from "./sample-link";

type Side = NonNullable<PropsForContentForHoverCard["side"]>;

export type PreviewForHoverCard = {
  // The name on the card, which is the words of its link.
  name: string;
  // A sentence under the name, of one or two lines.
  line: string;
  // A few facts, each a label and its value.
  facts: readonly { label: string; value: string }[];
};

// The link every example opens a card from: the name of a project, and the address its card
// previews. A card is only a preview, so its words must also stand at this address.
export const wordsForHoverCard = {
  name: projectStory.name.value,
  address: sampleAddress("/projects/studio-website"),
  // The words of the update in which the link stands.
  before: "The new pages are drafted in the ",
  after:
    " project, and the team reviews them together on Friday morning. Comments left before Thursday go into the next draft, and the pages go live a week later.",
} as const;

// The card of the project.
export const projectPreview: PreviewForHoverCard = {
  name: projectStory.name.value,
  line: "The new pages are in review until Friday morning.",
  facts: [
    { label: "Lead", value: storyProjects.studio.lead },
    { label: "Team", value: projectStory.team.people },
  ],
};

// The first name of a person, for a sentence that already stands under their full name.
const firstName = function firstName(name: string) {
  return name.split(" ")[0] ?? name;
};

// The people of the activity in use, each with the card that previews them. A card says only
// what the sample tool knows of a person: their role in the project and what they did in it.
export const peopleForHoverCard: readonly PreviewForHoverCard[] = [
  {
    name: ownerName,
    line: `As owner, ${firstName(ownerName)} signs off each page of the project.`,
    facts: [
      { label: "Pages", value: String(storyCounts.pages.value) },
      { label: "Last edit", value: "Today" },
    ],
  },
  {
    name: editorName,
    line: `As editor, ${firstName(editorName)} writes the pages and publishes them.`,
    facts: [
      { label: "Pages", value: "2" },
      { label: "Last edit", value: "Today" },
    ],
  },
  {
    name: nextEditorName,
    line: `As editor, ${firstName(nextEditorName)} reviews each draft and leaves notes.`,
    facts: [
      { label: "Pages", value: String(storyCounts.pages.value) },
      { label: "Last edit", value: "Yesterday" },
    ],
  },
];

// What each person did on the project, the newest first.
export const activityForHoverCard = [
  { person: ownerName, did: "moved the Home page to review", when: "Today" },
  { person: editorName, did: "published the Contact page", when: "Today" },
  { person: nextEditorName, did: "left a comment on About", when: "Yesterday" },
  { person: ownerName, did: "set the review for Friday", when: "Monday" },
] as const;

export type PlaceForHoverCard = {
  key: Side;
  name: string;
  description: string;
};

// The sides, in the order of the page.
export const sidesForHoverCard: readonly PlaceForHoverCard[] = [
  {
    key: "top",
    name: "Top",
    description: `Above its link, with its bottom edge ${measures.offset} pixels from it, for a link near the foot of the window.`,
  },
  {
    key: "right",
    name: "Right",
    description:
      "At the end of its link, for a link in a narrow column at the start of the window.",
  },
  {
    key: "bottom",
    name: "Bottom",
    description:
      "Under its link, where a line of words has the most room. This is the side it takes without a word.",
  },
  {
    key: "left",
    name: "Left",
    description:
      "At the start of its link, for a link in a narrow column at the end of the window.",
  },
];

export type StateForHoverCard = {
  key: "rest" | "open" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states of the link and of the card, in the order of the page.
export const statesForHoverCard: readonly StateForHoverCard[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Closed, the panel is not in the page at all. The link is a real link, with a dashed line under it.",
    code: "href",
  },
  {
    key: "open",
    name: "Open",
    description:
      "While the panel is open, the line under the link turns solid. The pointer at rest on the link opens it, and a touch screen never does.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the link, and the panel opens.",
    code: "outline-focus",
  },
];
