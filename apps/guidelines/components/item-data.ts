// What the Item page says about the item. The classes live with the part, and every number
// comes from its measures. The words are those of the sample project: sample words, not the
// words of PCX. Each example lists something else the team's tool holds, so no two examples
// show the same thing.

import type { ItemMediaProps } from "@pcx.agency/design-system/components/item";
import { itemMeasures as measures } from "@pcx.agency/design-system/measures/item";

import { avatarPeople } from "./avatar-data";
import { projectPeople } from "./project-people";
import {
  projectStates,
  storyProjects,
  studioPages,
  typeName,
} from "./project-story";

export type ItemProject = {
  name: string;
  // The line under the name: what the project is and the day the team hands it over.
  detail: string;
};

// The type of a project in a sentence: "A website", "An online store", "An iPhone application".
// A type that is a name, such as iPhone, keeps its capital.
const typeInSentence = function typeInSentence(
  type: (typeof storyProjects)[keyof typeof storyProjects]["type"],
): string {
  const name = typeName(type);
  const word =
    /^[A-Z][a-z]/.test(name) && !name.startsWith("Android")
      ? name.charAt(0).toLowerCase() + name.slice(1)
      : name;
  return `${/^[aeiou]/i.test(word) ? "An" : "A"} ${word}`;
};

// The six projects of the team, the one due first at the top, each with its type and its day.
// The search of the Empty page lists them too.
export const teamProjects: readonly ItemProject[] = Object.values(
  storyProjects,
).map((project) => ({
  name: project.name,
  detail: `${typeInSentence(project.type)} the team hands over on ${project.due}.`,
}));

const [owner, editor, nextEditor] = projectPeople;
const { studio, coffee, clinic } = storyProjects;

type TileColor = NonNullable<ItemMediaProps["color"]>;

// The marks the examples draw, by name, so the data names a mark and the pieces draw it.
export type NameForMark = "globe" | "calendar" | "file" | "picture";

export type ProjectRow = {
  name: string;
  // What the project is and the person who leads it.
  line: string;
  // The day the team hands it over, at the end of the row.
  due: string;
  color: TileColor;
  // The type of the project, whose mark the tile draws.
  type: (typeof storyProjects)[keyof typeof storyProjects]["type"];
};

// The three projects due first, each in a tile of its own brand color with the mark of its type,
// which says what the project is.
export const projectRows: readonly ProjectRow[] = [
  {
    name: studio.name,
    line: `${typeInSentence(studio.type)}, led by ${studio.lead}`,
    due: studio.due,
    color: "deep-tech-purple",
    type: studio.type,
  },
  {
    name: coffee.name,
    line: `${typeInSentence(coffee.type)}, led by ${coffee.lead}`,
    due: coffee.due,
    color: "digital-pink",
    type: coffee.type,
  },
  {
    name: clinic.name,
    line: `Online bookings, led by ${clinic.lead}`,
    due: clinic.due,
    color: "electric-blue",
    type: clinic.type,
  },
];

export type RowForKind = {
  name: string;
  line: string;
  // The words at the end of the row, where it has a value.
  value?: string;
  mark?: NameForMark;
  color?: TileColor;
  // The state of the switch at the end, where it has one.
  isOn?: boolean;
};

// The steps of the Studio website: words alone.
const steps: readonly RowForKind[] = [
  { name: "Brief", line: "Signed by the client on May 8" },
  { name: "Layouts", line: "Shared with the client on June 2" },
  { name: "Launch", line: `The website goes live on ${studio.due}` },
];

// The files of the project, each with the mark of its kind and how large it is. A file name is
// lowercase, with hyphens in place of spaces.
const files: readonly RowForKind[] = [
  {
    name: "home-layout.png",
    line: `The layout of Home, added by ${editor.name}`,
    value: "4 MB",
    mark: "picture",
  },
  {
    name: "content-draft.docx",
    line: `The words of every page, by ${nextEditor.name}`,
    value: "64 KB",
    mark: "file",
  },
  {
    name: "mood-board.pdf",
    line: `Colors and type, added by ${owner.name}`,
    value: "8 MB",
    mark: "file",
  },
];

// The places of the project, each in a tile of a brand color.
const places: readonly RowForKind[] = [
  {
    name: "Website",
    line: `Live at studio.example from ${studio.due}`,
    mark: "globe",
    color: "deep-tech-purple",
  },
  {
    name: "Documents",
    line: "The brief, the content and the invoices",
    mark: "file",
    color: "electric-blue",
  },
  {
    name: "Calendar",
    line: "Due days and meetings of the team",
    mark: "calendar",
    color: "digital-pink",
  },
];

// The team: the three people, with what each one does and when each was last active.
const presences = [
  "Owner of the project, active now",
  "Editor of the pages, active now",
  "Editor of the pages, seen yesterday",
] as const;
const people: readonly RowForKind[] = avatarPeople.map((person, index) => ({
  name: person.name,
  line: presences[index] ?? "",
}));

// The layouts of the pages of the website, each with its cover.
const layouts: readonly RowForKind[] = [
  {
    name: studioPages.home.name,
    line: `A layout by ${editor.name}, ready to review`,
  },
  {
    name: studioPages.work.name,
    line: `A layout by ${nextEditor.name}, still in progress`,
  },
  {
    name: studioPages.contact.name,
    line: `A layout by ${editor.name}, approved June 2`,
  },
];

// The emails of the project a person can turn on or off.
const emails: readonly RowForKind[] = [
  {
    name: "Pages to review",
    line: "An email when a page is ready",
    isOn: true,
  },
  {
    name: "Comments",
    line: "An email for each new comment",
    isOn: false,
  },
  {
    name: "Launch day",
    line: "One email the day the website opens",
    isOn: true,
  },
];

export type ItemKind = {
  key: "plain" | "icon" | "tile" | "avatar" | "picture" | "control";
  name: string;
  description: string;
  code: string;
  // The label of the list, for a screen reader.
  label: string;
  rows: readonly RowForKind[];
};

const { media } = measures;

// The kinds of an item, by what stands at its start and at its end, in the order of the page.
export const itemKinds: readonly ItemKind[] = [
  {
    key: "plain",
    name: "Plain",
    description:
      "A name and a line under it, and nothing else. The row has no box and no fill, so a list of words reads as part of the page.",
    code: "ItemContent",
    label: `Steps of the ${studio.name}`,
    rows: steps,
  },
  {
    key: "icon",
    name: "Icon",
    description: `A bare icon of ${media.mark} pixels in the muted ink. A value at the end, in the same muted ink, says how large each file is.`,
    code: "ItemMedia",
    label: `Files of the ${studio.name}`,
    rows: files,
  },
  {
    key: "tile",
    name: "Tile",
    description:
      "The icon stands in a tile on a wash of a brand color. A tile in a brand color takes that color for its line, as the Avatar does.",
    code: 'variant="tile"',
    label: `Places of the ${studio.name}`,
    rows: places,
  },
  {
    key: "avatar",
    name: "Avatar",
    description: `A person stands as an Avatar of ${media.height} pixels, as tall as the two lines of words. A screen reader hears the name beside it only once.`,
    code: "Avatar",
    label: `Team of the ${studio.name}`,
    rows: people,
  },
  {
    key: "picture",
    name: "Picture",
    description: `A picture of ${media.picture} by ${media.height} pixels, with the inner corner of a control. Here each one is the cover of a layout.`,
    code: 'variant="picture"',
    label: `Layouts of the ${studio.name}`,
    rows: layouts,
  },
  {
    key: "control",
    name: "Control",
    description:
      "A control such as a Switch stands at the end, above the box of a link, and changes the setting of its row at once.",
    code: "ItemActions",
    label: `Emails of the ${studio.name}`,
    rows: emails,
  },
];

export type StateForLink = {
  key: "rest" | "hover" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states of a linked row, in the order of the page.
export const statesForLinks: readonly StateForLink[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The link stands in the name, and its unseen box covers the row. A press anywhere in a row opens its project.",
    code: "ItemLink",
  },
  {
    key: "hover",
    name: "Hover",
    description: `The box takes a wash of the ink at ${measures.wash} percent. It reaches ${measures.reach} pixels past the row, so the room around its words is even.`,
    code: "hover:after:bg-ink/10",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the outline of the button stands around the whole row, so a person sees what a press opens.",
    code: "outline-focus",
  },
];

// The classes that hold a linked row in its state, so it shows without a pointer or the keyboard.
export const holdingClasses: Record<StateForLink["key"], string> = {
  rest: "",
  hover: "after:bg-ink/quiet",
  focus: "after:outline-(length:--line-strong)",
};

// The row that each held picture holds in its state: the second, so a row stands above and
// under it.
export const rowHeld = 1;

// Where a page of the website stands in the list of pages: waiting for the review of the
// client, a draft, or published.
export type PageState = "review" | "draft" | "published";

export type PageRow = {
  name: string;
  // Where the page stands before a person uses the list: the state the story gives it.
  state: PageState;
};

// The state of the story a page starts in, as the list names it.
const pageStateOf = function pageStateOf(
  state: (typeof studioPages)[keyof typeof studioPages]["state"],
): PageState {
  return state === projectStates.review ? "review" : "draft";
};

// The pages of the website in the sample tool, each in the state the story gives it: none of
// them is live yet.
export const websitePages: readonly PageRow[] = [
  studioPages.home,
  studioPages.work,
  studioPages.contact,
  studioPages.about,
].map((page) => ({ name: page.name, state: pageStateOf(page.state) }));

// What a screen reader hears for the button that makes a page a draft again. The words of the
// button stand in it, so a person who speaks to the page can press it by its name.
export const draftAgainLabel = function draftAgainLabel(name: string) {
  return `Move ${name} back to draft`;
};

// What the read-out says once a page is a draft again.
export const draftAgainDone = function draftAgainDone(name: string) {
  return `Moved ${name} back to draft`;
};

// The words of the list of pages in use.
export const pageListWords = {
  title: "Pages",
  line: `The pages of the ${studio.name}. A page stays off the website until the team publishes it.`,
  all: "Publish all",
  everyDone: "Published all pages",
  publish: "Publish",
  published: "Published",
  // The button of a published page, which makes it a draft again. A screen reader hears the
  // name of the page in it, and the read-out says what was done.
  draftAgain: "Back to draft",
  // The line under the name of a page in each state.
  lines: {
    review: "In review, not yet live on the website",
    draft: "A draft, not yet live on the website",
    published: "Published and live on the website",
  },
  label: "Last action",
} as const;
