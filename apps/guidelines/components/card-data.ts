// What the Card pages say about the card. The classes live with the part, and every number
// comes from its measures. Each example holds one real thing of the sample project, and no two
// examples hold the same thing. The words are sample words, not the words of PCX.

import { avatarPeople } from "./avatar-data";
import { projectStory, storyProjects, typeName } from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;

// The project the cards belong to.
export const projectName = studio.name;

// The team of the project, for a row of avatars: its name for a screen reader, and the people.
export const team = {
  label: `The team of the ${projectName}`,
  people: avatarPeople,
} as const;

// The project card of the opening: the project, its state, how far it has come and its team.
export const projectCard = {
  title: projectName,
  state: "In progress",
  words: `A new website for the studio itself, with its work, its team and a page for each service.`,
  progress: { label: "Pages ready", done: 6, total: 12 },
  action: "Open project",
} as const;

// The value of a progress of pages, in the words of the task, such as "6 of 12".
export const pagesOf = function pagesOf(done: number, total: number) {
  return `${done} of ${total}`;
};

export type SampleForCard = {
  key: "plain" | "action" | "footer" | "picture";
  name: string;
  description: string;
  code: string;
};

// The kinds of a card, in the order of the page. Each row holds a live card of its own thing.
export const kindsForCard: readonly SampleForCard[] = [
  {
    key: "plain",
    name: "Plain",
    description:
      "A title and what belongs to it, and nothing else. Here the card holds one number of the project, with the line that shows how far it has come.",
    code: "Card",
  },
  {
    key: "action",
    name: "With an action",
    description:
      "The action stands at the end of the header, on the first line of the title. The card holds a list, so its rows are parted by dashed lines and never by boxes.",
    code: "ActionForCard",
  },
  {
    key: "footer",
    name: "With a footer",
    description:
      "The footer keeps the actions of the card at its end. The main action stands last, and a second action stands before it, in the ghost look.",
    code: "FooterForCard",
  },
  {
    key: "picture",
    name: "With a picture",
    description:
      "A picture stands first, inside the room of the card, at 16:9. Its corner is smaller, so the picture lines up with the words under it.",
    code: "<AspectRatio ratio={16 / 9}>",
  },
];

// The number of the plain card: the pages of the website that are ready.
export const numberCard = {
  title: projectCard.progress.label,
  words: "Half the pages are ready for the client to review.",
} as const;

// The list of the card with an action: the people of the project.
export const teamCard = {
  title: "Project team",
  action: "Invite",
  words: `The three people of the studio who design, write and build the ${projectName}.`,
} as const;

// The form of the card with a footer: a new project, named and typed.
export const formCard = {
  title: "New project",
  words: "Give the project a name and a type, and the team can start on it.",
  name: projectStory.name,
  type: projectStory.type,
  cancel: "Cancel",
  main: "Create project",
} as const;

// The picture card: a page of the website, with its cover.
export const pictureCard = {
  title: "Home page",
  words: `The first page a visitor of the ${projectName} sees, with the newest work at its top.`,
  action: "Open page",
} as const;

export type StateForCard = {
  key: "rest" | "hover" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states of a linked card, in the order of the page.
export const statesForCard: readonly StateForCard[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The link stands inside the title, so a screen reader reads its name. Its unseen box covers the card, so a press anywhere on the card follows it.",
    code: "AnchorForCard",
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer, the unseen box draws the strong line over the line of the card, so a person sees that the whole card can be pressed.",
    code: "hover:after:outline-strong-line",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line in the focus color stands around the whole card, and not only around the words of the title.",
    code: "outline-focus",
  },
];

export type ProjectForCard = {
  name: string;
  type: string;
  words: string;
  due: string;
};

// The project of the linked states, which is the first of the four.
export const studioProject: ProjectForCard = {
  name: studio.name,
  type: typeName(studio.type),
  words: "A new website for the studio, with its work and its team.",
  due: `Due ${studio.due}`,
};

// The four projects of the team, the one due first at the top, each with its type, a sentence
// on what it is and the day it is due.
export const projectsForCard: readonly ProjectForCard[] = [
  studioProject,
  {
    name: coffee.name,
    type: typeName(coffee.type),
    words: "An online store that sells the beans of a small coffee shop.",
    due: `Due ${coffee.due}`,
  },
  {
    name: clinic.name,
    type: typeName(clinic.type),
    words: "A web application where patients book a visit to the clinic.",
    due: `Due ${clinic.due}`,
  },
  {
    name: travel.name,
    type: typeName(travel.type),
    words: "An application that keeps the notes and the photos of a trip.",
    due: `Due ${travel.due}`,
  },
];

export type NumberForCard = {
  label: string;
  value: number;
  words: string;
};

// Four numbers of the project, for the group of four. A number is even, or 5.
export const numbersForCard: readonly NumberForCard[] = [
  {
    label: "Pages in review",
    value: 4,
    words: "Four pages wait for the client to read them.",
  },
  {
    label: "Comments open",
    value: 8,
    words: "Notes from the client that still need an answer.",
  },
  {
    label: "Weeks to launch",
    value: 6,
    words: `The team hands the website over on ${studio.due}.`,
  },
  {
    label: "Files shared",
    value: 24,
    words: "Pictures, words and fonts the client sent to the team.",
  },
];

export type GroupVariantForCard = {
  key: "two" | "four";
  name: string;
  description: string;
  code: string;
};

// The two groups of the page: the projects in two columns, the numbers in four.
export const groupVariantsForCard: readonly GroupVariantForCard[] = [
  {
    key: "two",
    name: "Two columns",
    description:
      "The four projects of the team, each a linked card, in one frame with one hairline between two neighbors. Below the tablet width they stack in one column.",
    code: "columns={2}",
  },
  {
    key: "four",
    name: "Four columns",
    description:
      "Four numbers of the project side by side, each with its label and a line on what it counts. From the tablet width they stand two by two, and on a phone they stack.",
    code: "columns={4}",
  },
];

export type NoticeForCard = {
  value: string;
  label: string;
  words: string;
  isOn: boolean;
};

// The notifications of the project, each a switch that takes hold when the card is saved.
export const noticesForCard: readonly NoticeForCard[] = [
  {
    value: "review",
    label: "A page is ready to review",
    words: "Sent when an editor marks a page as done and ready.",
    isOn: true,
  },
  {
    value: "comment",
    label: "Someone leaves a comment",
    words: "Sent each time the client writes a note on a page.",
    isOn: true,
  },
  {
    value: "live",
    label: "The project goes live",
    words: "Sent once only, on the day the website opens.",
    isOn: false,
  },
];

// The words of the screen in use: the project, its card of notifications and its actions.
export const inUse = {
  title: projectName,
  text: `Choose what the team hears about while the ${projectName} is built.`,
  card: {
    title: "Notifications",
    words: `Emails about the project go to ${projectStory.contact.value}, the shared address of the studio.`,
    undo: "Undo changes",
    save: projectStory.change.save,
  },
  saved: "Changes saved",
  undone: "Changes undone",
} as const;

// What the read-out says when a switch moves: the notification, and whether it is on now.
export const noticeTurned = function noticeTurned(
  notice: NoticeForCard,
  isOn: boolean,
) {
  return `${notice.label}: ${isOn ? "on" : "off"}`;
};
