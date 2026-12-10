import { editorName, projectPeople } from "./project-people";
import { projectStory, studioPages } from "./project-story";
import { sampleAddress } from "./sample-link";

// What the page of the Trail shows. The classes live with the part. Every number comes from
// the measures of the part, and the words are those of a project that a person looks after.

// One step of a trail. A step with an address is a link, a step without one is the current
// page, and a gap stands for the steps that were left out.
export type StepForTrail = {
  name: string;
  href?: string;
  isGap?: boolean;
};

// Every link of an example has the address of a page of the sample website, and a press on it
// stays on the page (`stayOnPage`), so the example never leaves it.
const addresses = {
  projects: sampleAddress("/projects"),
  project: sampleAddress("/projects/studio-website"),
  settings: sampleAddress("/projects/studio-website/settings"),
  redesign: sampleAddress("/projects/studio-website/redesign"),
  home: sampleAddress("/projects/studio-website/redesign/home"),
  sections: sampleAddress("/projects/studio-website/redesign/home/sections"),
  hero: sampleAddress("/projects/studio-website/redesign/home/sections/hero"),
} as const;

// A trail of four steps, with the current page last.
export const stepsForTrail: readonly StepForTrail[] = [
  { name: "Projects", href: addresses.projects },
  { name: projectStory.name.value, href: addresses.project },
  { name: "Settings", href: addresses.settings },
  { name: "Team" },
];

// The same trail, with the middle steps left out and the first step and the current page kept.
export const leftOutForTrail: readonly StepForTrail[] = [
  { name: "Projects", href: addresses.projects },
  { name: "More pages", isGap: true },
  { name: "Settings", href: addresses.settings },
  { name: "Team" },
];

// A trail of seven steps with longer names, which wraps onto a second line on a phone.
export const longForTrail: readonly StepForTrail[] = [
  { name: "Projects", href: addresses.projects },
  { name: projectStory.name.value, href: addresses.project },
  { name: "Website redesign", href: addresses.redesign },
  { name: "Home", href: addresses.home },
  { name: "Sections", href: addresses.sections },
  { name: "Hero section", href: addresses.hero },
  { name: "Headline and sub-title" },
];

// The room of the long trail, in pixels, which a person sets with a slider: the least, where
// the longest name still stands on one line and the trail takes six lines, so a phone shows a
// change too; the most, where the seven steps stand on one line; the room it starts with, the
// width of a phone; and the step of the slider. Every one is an even number, so the read-out
// of the room is one too.
export const roomForTrail = {
  least: 180,
  most: 760,
  first: 360,
  step: 20,
} as const;

// The page that the long trail leads to, under the trail: one quiet line and a few facts. Its
// editor is a person of the sample project.
export const pageForLongTrail = {
  line: `The first words of the home page of ${projectStory.name.value}.`,
  facts: [
    { term: "State", value: studioPages.home.state },
    { term: "Editor", value: editorName },
    { term: "Review", value: "Friday" },
  ],
} as const;

// When each person of the team was last in the project, in the order of the people: the second
// line of their row.
const lastSeen = ["Active now", "Active an hour ago", "Active yesterday"];

// The team page that the trail of the example in use leads to. Its people are those of the
// sample project, whose names the owner of the brand approved, each with their role and the
// last time they were in the project.
export const teamForTrail = {
  line: `Everyone on the team can see and change ${projectStory.name.value}. Only the owner can remove it.`,
  action: "Invite people",
  people: projectPeople.map((person, index) => ({
    ...person,
    seen: lastSeen[index] ?? "",
  })),
} as const;

export type StateForTrail = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The states of a step, in the order of the page.
export const statesForTrail: readonly StateForTrail[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "A link stands quiet in the muted ink, so the current page at the end of the trail is the first step a person reads.",
    code: "text-muted-ink",
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer a link takes the ink, so a person sees which step a press would follow before they press it.",
    code: "hover:text-ink",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the link, with the round corner of a button and room around the name.",
    code: "outline-focus",
  },
  {
    key: "current",
    name: "Current page",
    description:
      "The last step is the page a person is on: the ink at the semi-bold weight, and no link, as it would lead back to itself.",
    code: 'aria-current="page"',
  },
];
