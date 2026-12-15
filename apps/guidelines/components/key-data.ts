// What the Key pages say about the key. The classes live with the part, and every number comes
// from its measures. The words are the words of an example project.

import type { KeySign } from "@pcx.agency/design-system/components/key";
import { keyMeasures as measures } from "@pcx.agency/design-system/measures/key";

import { projectStory, storyProjects } from "./project-story";

const { studio } = storyProjects;

export type KeyKind = {
  key: "letter" | "word" | "sign" | "group";
  name: string;
  description: string;
  code: string;
};

// What a key shows, in the order of the page.
export const keyKinds: readonly KeyKind[] = [
  {
    key: "letter",
    name: "Letter",
    description: `A letter or a number on its own. The key is ${measures.width} pixels wide and ${measures.height} tall, so a single letter makes a small square with round corners.`,
    code: "<Key>S</Key>",
  },
  {
    key: "word",
    name: "Word",
    description: `A word such as Enter, Tab or Escape. The key grows with its word and keeps ${measures.padding} pixels of room at each side, so a long word never touches its line.`,
    code: "<Key>Enter</Key>",
  },
  {
    key: "sign",
    name: "Sign",
    description:
      "A sign that stands for a key, such as the command sign. The key is given the name of the sign, draws it with the stroke of the icons, and gives a screen reader the name instead.",
    code: '<Key sign="command" />',
  },
  {
    key: "group",
    name: "Group",
    description: `Two keys or more that are pressed together. The group keeps ${measures.gap} pixels between its keys, and a plus sign between them is written by the page that needs one.`,
    code: "<KeyGroup>",
  },
];

// The keyboards the tool shows keys for.
export type Platform = "mac" | "windows";

// The words of the control that switches the keyboard, and of the read-out beside it.
export const platformWords = {
  label: "Keys shown for",
  mac: { name: "Mac", action: "Show Windows keys" },
  windows: { name: "Windows", action: "Show Mac keys" },
} as const;

// The keys of a shortcut. A command or a shift key is a sign on a Mac and a word on Windows.
export type KeyName = "command" | "shift" | "S" | "K" | "N" | "P" | "Esc";

// A key shows a word, or a sign that the Key draws and names for a screen reader by itself.
export type KeyShown = { text: string } | { sign: KeySign };

const signs: Partial<Record<KeyName, Record<Platform, KeyShown>>> = {
  command: {
    mac: { sign: "command" },
    windows: { text: "Ctrl" },
  },
  shift: {
    mac: { sign: "shift" },
    windows: { text: "Shift" },
  },
};

// What a key shows on a keyboard: its sign or its word.
export const keyShown = function keyShown(
  name: KeyName,
  platform: Platform,
): KeyShown {
  return signs[name]?.[platform] ?? { text: name };
};

export type Shortcut = {
  id: "save" | "search" | "page" | "preview" | "close";
  name: string;
  detail: string;
  keys: readonly KeyName[];
};

const save: Shortcut = {
  id: "save",
  name: projectStory.change.save,
  detail: "Saves the open page and keeps the version before it.",
  keys: ["command", "S"],
};

const search: Shortcut = {
  id: "search",
  name: "Search projects",
  detail: "Opens the search over every project of the team.",
  keys: ["command", "K"],
};

const page: Shortcut = {
  id: "page",
  name: "New page",
  detail: "Adds a draft page at the end of the website.",
  keys: ["command", "shift", "N"],
};

const preview: Shortcut = {
  id: "preview",
  name: "Preview page",
  detail: "Shows the open page as a visitor sees it.",
  keys: ["command", "shift", "P"],
};

const close: Shortcut = {
  id: "close",
  name: "Close the panel",
  detail: "Closes the panel that is open and goes back to the page.",
  keys: ["Esc"],
};

// The shortcuts of the studio's tool, in the order of a day of work.
export const shortcuts: readonly Shortcut[] = [
  save,
  search,
  page,
  preview,
  close,
];

// The words of the list of shortcuts.
export const shortcutWords = {
  title: "Shortcuts",
  line: `The keys for working on ${studio.name} without a pointer.`,
} as const;

// The shortcuts that stand in a hint and in a menu.
export const shortcutPlaces = {
  hint: save,
  menu: [save, page, preview],
} as const;

// The names of the keys of a shortcut, as `aria-keyshortcuts` reads them: joined by a plus sign.
const namesForReader: Partial<Record<KeyName, string>> = {
  command: "Meta",
  shift: "Shift",
};

export const shortcutNames = function shortcutNames(
  shortcut: Shortcut,
): string {
  return shortcut.keys.map((name) => namesForReader[name] ?? name).join("+");
};
