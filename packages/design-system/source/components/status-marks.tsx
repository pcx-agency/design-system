import { statusLooks } from "./field.tsx";
import { IconNote } from "./icons.tsx";

// The ink, the mark and the word of each of the four statuses: the three a field shows, and
// the note. A part that tells how something went reads them here, so every part draws a
// status the same way, and never by its color alone.
export const statusMarks = {
  ...statusLooks,
  note: { ink: "text-note-ink", mark: IconNote, word: "Note" },
} as const;

export type StatusName = keyof typeof statusMarks;
