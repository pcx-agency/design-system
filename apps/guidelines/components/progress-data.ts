// What the Progress page says about the progress. The classes themselves live with the part, in
// the design system. The colors are the ones every part takes, so they are read and never typed
// twice. The projects and the people of the examples come from the story.

import { partColors } from "./part-colors";
import { editorName, nextEditorName, ownerName } from "./project-people";

export const progressColors = partColors;

// How far the figure and every color of the page have come, in percent.
export const shownValue = 60;

// The value a person moves with two buttons, and the steps they take, in percent.
export const valueMoved = { start: 40, step: 10 } as const;

// A task counted in whole things, not in percent: the pages of the website that are ready.
export const pagesReady = { done: 6, total: 12, label: "Pages ready" } as const;

// How the examples that count by themselves pass the time, in milliseconds.
export const pace = 500;

// The value after some ticks: nothing is known for the first ones, then it climbs by a step
// at each, up to one hundred.
export const valueAt = function valueAt(
  ticks: number,
  hold: number,
  step: number,
): number | null {
  return ticks < hold ? null : Math.min(100, (ticks - hold) * step);
};

// The file the unknown example checks before it counts.
export const fileChecked = {
  label: "content-draft.docx",
  hold: 5,
  step: 10,
} as const;

// The file that an unknown end stands for, with no way to count it.
export const filePrepared = { label: "Preparing the files" } as const;

export type Upload = {
  key: string;
  name: string;
  size: string;
  // Who added the file.
  by: string;
  // Ticks before the first value is known, and the percent each tick adds.
  hold: number;
  step: number;
};

// The files of the "In use" example, each on its way up at its own speed. The last starts with
// no known end, as a file does while the server checks it.
export const uploads: readonly Upload[] = [
  {
    key: "mood-board",
    name: "mood-board.pdf",
    size: "12 MB",
    by: ownerName,
    hold: 0,
    step: 10,
  },
  {
    key: "logos",
    name: "logo-files.zip",
    size: "8 MB",
    by: editorName,
    hold: 0,
    step: 4,
  },
  {
    key: "content",
    name: "content-draft.docx",
    size: "2 MB",
    by: nextEditorName,
    hold: 4,
    step: 10,
  },
];

export type ProgressState = {
  key: string;
  name: string;
  description: string;
  code: string;
  value: number | null;
};

export const progressStates: readonly ProgressState[] = [
  {
    key: "under-way",
    name: "Under way",
    description:
      "The indicator covers part of the track, and the value says how much in words as well as in length.",
    code: "data-progressing",
    value: 40,
  },
  {
    key: "complete",
    name: "Complete",
    description:
      "The indicator fills the track, and the value reads one hundred percent, so the end is told without color.",
    code: "data-complete",
    value: 100,
  },
  {
    key: "unknown",
    name: "Unknown",
    description:
      "No one knows how far the work is, so a block slides along the track and the value is left out.",
    code: "data-indeterminate",
    value: null,
  },
];
