// What the Navigation menu page says about the menu. The classes live with the part, and every
// number comes from its measures. The links are the pages of a sample tool for projects, at a
// reserved address, so no example leads to a real one. They are plain words about an imaginary
// project, taken from the story of the examples, not the words of PCX.

import { navigationMenuMeasures as measures } from "@pcx-agency/design-system/measures/navigation-menu";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";
import { sampleAddress } from "./sample-link";

export type NavigationMenuEntry = {
  key: string;
  name: string;
  description: string;
  href: string;
};

export type NavigationMenuPanel = {
  key: string;
  // The words of the trigger, and the name the read-out shows while the panel is open.
  name: string;
  // A wide panel takes two columns from the phone width up.
  isWide: boolean;
  entries: readonly NavigationMenuEntry[];
};

// The two panels of every example: a wide one of four links and a narrow one of two, so the
// popup changes its width and its height between them.
export const navigationMenuPanels: readonly NavigationMenuPanel[] = [
  {
    key: "work",
    name: "Work",
    isWide: true,
    entries: [
      {
        key: "projects",
        name: "Projects",
        description: "See every project and its state.",
        href: sampleAddress("/projects"),
      },
      {
        key: "reports",
        name: "Reports",
        description: "Track the hours and budget spent.",
        href: sampleAddress("/reports"),
      },
      {
        key: "team",
        name: "Team",
        description: "Find out who works on which project.",
        href: sampleAddress("/team"),
      },
      {
        key: "settings",
        name: "Settings",
        description: "Set who may see each project.",
        href: sampleAddress("/settings"),
      },
    ],
  },
  {
    key: "help",
    name: "Help",
    isWide: false,
    entries: [
      {
        key: "guide",
        name: "Guide",
        description: "Learn to start and run a project.",
        href: sampleAddress("/guide"),
      },
      {
        key: "changes",
        name: "Changes",
        description: "See what is new in the tool.",
        href: sampleAddress("/changes"),
      },
    ],
  },
];

// The plain link of the bar, with no panel.
export const navigationMenuPlainLink = {
  key: "activity",
  name: "Activity",
  href: sampleAddress("/activity"),
};

// The name of the sample tool, at the start of its header.
export const navigationMenuWebsite = "Project tool";

// The activity screen of the sample tool, under its header in the example in use: what the
// team did on the project lately, the latest first.
export const navigationMenuActivity = {
  title: "Activity",
  line: `What the team did on ${projectStory.name.value} this month, the latest first.`,
  action: "Export",
  person: ownerName,
  events: [
    {
      key: "review",
      what: `${nextEditorName} marked the home page ready to review`,
      when: "May 14",
    },
    {
      key: "comment",
      what: `${editorName} left a comment on the contact page`,
      when: "May 12",
    },
    {
      key: "launch",
      what: `${ownerName} set the launch of ${projectStory.name.value} for ${storyProjects.studio.due}`,
      when: "May 10",
    },
    {
      key: "page",
      what: `${nextEditorName} added a page about the team`,
      when: "May 8",
    },
  ],
} as const;

export type NavigationMenuState = {
  key: "rest" | "hover" | "open" | "focus" | "current" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of an item of the bar, in the order of the page.
export const navigationMenuStates: readonly NavigationMenuState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The words stand in the ink, and the chevron points down in the muted ink, so a person sees that the item opens a panel.",
    code: "NavigationMenuTrigger",
  },
  {
    key: "hover",
    name: "Hover",
    description: `A wash of the ink at ${measures.wash} percent under the pointer. After ${measures.delay} milliseconds the panel opens under the trigger.`,
    code: `hover:bg-ink/${measures.wash}`,
  },
  {
    key: "open",
    name: "Open",
    description:
      "Rest the pointer on it, press it, or use the down arrow key. The wash stays, the chevron points up, and the panel opens under the trigger.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the item, with the round corner of a button. The down arrow key then opens its panel.",
    code: "outline-focus",
  },
  {
    key: "current",
    name: "Current page",
    description: `A line of ${measures.line} pixels in Electric Blue with round ends under the name, and aria-current for a screen reader.`,
    code: "active",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "Half as strong, and it takes no press. It stays in the order of Tab, so a screen reader still finds it.",
    code: "disabled",
  },
];
