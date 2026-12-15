// What the Iconography page says about icons. Every size and every line comes from the measures
// of an icon in the package, which its stylesheet draws, and every gap from the measures of the
// part that holds the icon. The words are the words of the sample project.

import { buttonMeasures } from "@pcx.agency/design-system/measures/button";
import { iconMeasures } from "@pcx.agency/design-system/measures/icon";
import { inputGroupMeasures } from "@pcx.agency/design-system/measures/input-group";
import { menuMeasures } from "@pcx.agency/design-system/measures/menu";
import { motionIconMeasures } from "@pcx.agency/design-system/measures/motion-icon";

import { projectRows } from "./item-data";
import { inWords } from "./opening-facts";
import {
  editorName,
  nextEditorName,
  pastProjects,
  storyProjects,
} from "./project-story";
import { columnWords, runningProjects } from "./table-data";

const { sizes, lines, classes } = iconMeasures;

// A measure in pixels, as a fact at the end of a case, such as "16px".
const inPixels = function inPixels(pixels: number) {
  return `${pixels}px`;
};

// A number in a sentence, such as "1.5 pixels".
const pixelsInWords = function pixelsInWords(pixels: number) {
  return `${pixels} pixels`;
};

// The address of Lucide, where a person finds an icon.
export const lucideAddress = "https://lucide.dev";

// The facts of the opening.
export const iconographyFacts = [
  { term: "Set", detail: "Lucide" },
  {
    term: "Sizes",
    detail: `Four, ${sizes.tight} to ${sizes.large}`,
  },
  {
    term: `Line at ${sizes.tight} to ${sizes.medium}`,
    detail: pixelsInWords(lines.small),
  },
  { term: `Line at ${sizes.large}`, detail: pixelsInWords(lines.large) },
  { term: "Color", detail: "Its words" },
  { term: "Motion", detail: "Once, then still" },
] as const;

export type IconSize = {
  key: keyof typeof sizes;
  name: string;
  // The size and the line it draws.
  pixels: string;
  line: string;
  // Where the parts of the package draw an icon at this size, as the scene under it shows.
  description: string;
  // The widest the scene grows on its stage.
  width: "medium" | "large";
};

// The four sizes, smallest first, each with the place the parts of the package give it.
export const iconSizes: readonly IconSize[] = [
  {
    key: "tight",
    name: "Tight",
    pixels: inPixels(sizes.tight),
    line: `Line ${inPixels(lines.tight)}`,
    description:
      "Only for a tight place inside a part, never beside words on its own: the two chevrons of a heading that sorts, as here, and the cross that removes a chip from a combo box.",
    width: "large",
  },
  {
    key: "small",
    name: "Small",
    pixels: inPixels(sizes.small),
    line: `Line ${inPixels(lines.small)}`,
    description:
      "Beside the small and body styles: in a button, in a field, in a row of a menu and at the start of the message of a field. It is the size an icon has when nothing sets one, as beside each file here.",
    width: "large",
  },
  {
    key: "medium",
    name: "Medium",
    pixels: inPixels(sizes.medium),
    line: `Line ${inPixels(lines.medium)}`,
    description:
      "In the media of an item, beside its two lines of words. A large button and the trigger of an accordion take it too, beside the sub-heading style.",
    width: "large",
  },
  {
    key: "large",
    name: "Large",
    pixels: inPixels(sizes.large),
    line: `Line ${inPixels(lines.large)}`,
    description:
      "In the tile of an empty place, over its title, its sentence and its action. The icon takes the ink of its tile.",
    width: "medium",
  },
];

const { studio } = storyProjects;

// The scene of the tight size: the projects under way, three of them, sorted by name.
export const sortScene = {
  label: "Projects sorted by name",
  columns: {
    project: columnWords.project,
    due: columnWords.due,
    screens: columnWords.screens,
  },
  rows: [...runningProjects]
    .sort((first, second) => first.name.localeCompare(second.name))
    .slice(0, 3)
    .map((project) => ({
      key: project.key,
      name: project.name,
      due: project.due,
      screens: project.screens,
    })),
} as const;

// The scene of the small size: the files of the project of the story, with the action that
// exports them.
export const filesScene = {
  title: "Files",
  line: `Every file of the ${studio.name}.`,
  action: "Export files",
  // The word before the day a file was added, left out on a phone.
  added: "Added",
  files: [
    { name: "project-brief.pdf", kind: "file", added: "June 2" },
    { name: "home-layout.png", kind: "picture", added: "June 8" },
    { name: "contact-page.pdf", kind: "file", added: "June 10" },
  ],
} as const;

// The scene of the medium size: the three projects due first, each in its brand color.
export const projectsScene = projectRows.map((project) => ({
  ...project,
  due: `Due ${project.due}`,
}));

// The scene of the large size: a project with no files yet.
export const emptyScene = {
  title: "No files yet",
  line: `The files that ${editorName} and ${nextEditorName} add to the ${studio.name} stand here.`,
  action: "Upload a file",
} as const;

// The word under a gap, at the end of each case in use.
const gapWords = "Gap to the words";

// The projects, under way or handed over, whose name holds the word typed into the search.
const typed = "Studio";
const projectsFound = [
  ...Object.values(storyProjects),
  ...Object.values(pastProjects),
].filter((project) => project.name.toLowerCase().includes(typed.toLowerCase()));

// The parts in use, each with the gap between its icon and its words, from its measures.
export const iconsInUse = {
  button: {
    name: "Buttons with an icon",
    description:
      "The head of a project with its actions. An icon stands before a label, or after it where the action leads on, and a button with only an icon carries a name for a screen reader.",
    value: inPixels(buttonMeasures.gap.default),
    detail: gapWords,
    code: '<IconShare data-icon="inline-start" />',
    title: studio.name,
    line: `${studio.about} Due ${studio.due}.`,
    share: "Share",
    invite: "Invite",
    settings: "Project settings",
    publish: "Publish",
  },
  field: {
    name: "A field with an icon",
    description:
      "A search field takes its icon in an add-on at its start, in the muted ink of the field. The projects it finds stand under it, each with the icon of its kind.",
    value: inPixels(inputGroupMeasures.room),
    detail: gapWords,
    code: "<InputGroupAddon><IconSearch /></InputGroupAddon>",
    label: "Search projects",
    // A borrowed icon has no size of its own, so the rows give each mark the small size.
    sizeClass: classes.small,
    typed,
    count: `${inWords(projectsFound.length)} projects of the team match this name.`,
    projects: projectsFound.map((project) => ({
      name: project.name,
      type: project.type,
      end: "due" in project ? `Due ${project.due}` : `Done ${project.done}`,
    })),
  },
  menu: {
    name: "A menu with icons",
    description:
      "Each row of a menu can lead with an icon, and every icon is the same size, so the labels start on one line. The row that deletes stands last, in its own color.",
    value: inPixels(menuMeasures.row.gap),
    detail: gapWords,
    code: "<MenuItem><IconShare />Share project</MenuItem>",
    trigger: "Project",
    rows: {
      open: { name: "Open project", keys: "⌘O", keysNamed: "Meta+O" },
      duplicate: { name: "Duplicate project", keys: "⌘D", keysNamed: "Meta+D" },
      share: { name: "Share project" },
      invite: { name: "Invite people" },
      export: { name: "Export files" },
      delete: {
        name: "Delete project",
        keys: "⌘⌫",
        keysNamed: "Meta+Backspace",
      },
    },
  },
} as const;

// The numbers the rules of the page name, from the measures.
export const iconographyRuleNumbers = {
  sizes: `${sizes.small}, ${sizes.medium} or ${sizes.large} pixels`,
  tight: `${sizes.tight} pixels`,
  className: classes.small,
  size: sizes,
  line: lines,
  gaps: buttonMeasures.gap,
  gapInField: inputGroupMeasures.room,
  gapInMenu: menuMeasures.row.gap,
} as const;

// The motion icons. Their Lottie files come from Iconly under a license that forbids passing
// them on, so they stay out of the repository, in a folder of the website that git ignores. The
// page plays the baked file of each, which `pnpm motion:bake` writes beside the original, and
// shows them only when every baked file is there.
export const motionFolder = "/motion/";

export const motionIcons = [
  { key: "success", name: "Success" },
  { key: "error", name: "Error" },
  { key: "warning", name: "Warning" },
  { key: "upload", name: "Upload" },
  { key: "download", name: "Download" },
  { key: "search", name: "Search" },
] as const;

// The address of the baked file of a motion icon, such as "/motion/success.baked.json".
export const motionAddress = function motionAddress(key: string) {
  return `${motionFolder}${key}.baked.json`;
};

// The case of the six, with the size they show at: twice the least size of a motion icon, the
// size of the icon of an empty place shown large.
export const motionCase = {
  name: "Six motion icons",
  description:
    "Each plays once when it comes into view, then rests on its last frame. Its line takes the color of the words around it, in both themes.",
  value: inPixels(motionIconMeasures.size * 2),
  detail: `Line ${inPixels(motionIconMeasures.line)}`,
  code: `<MotionIcon source="${motionAddress("success")}" />`,
  sizeClass: "size-12",
  again: "Play again",
} as const;

// The text of the Motion section, from the measures.
export const motionText = `A few icons move once, to mark a moment. They come from Iconly, take the color of the words around them, and stand at ${pixelsInWords(motionIconMeasures.size)} or larger.`;

// The size of the icon the opening draws on its grid: the one still icon drawn large, as a
// drawing of the grid it is made on.
export const sizeOnGrid = "size-60 max-phone:size-48";

// The rules of motion, in words, from the measures.
export const motionRules = [
  "A motion icon marks a moment, never a control, such as the success or the error of an action. Buttons, menus, fields and the tile of an empty place keep their still icons.",
  "It plays once, when it comes into view or when its moment comes, and rests on its last frame. Nothing loops.",
  "With reduced motion it shows its last frame and never plays.",
  `It is ${pixelsInWords(motionIconMeasures.size)} or larger, in the color of its words, and its line is ${pixelsInWords(motionIconMeasures.line)} at every size.`,
] as const;
