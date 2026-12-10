import { nameForStatus } from "../statuses.ts";
import type { StatusName } from "../statuses.ts";

import { IconError, IconNote, IconSuccess, IconWarning } from "./icons.tsx";

export type { StatusName };

// The statuses a field shows: every status but the note, which tells and never asks.
export type StatusKey = Exclude<StatusName, "note">;

type StatusLook = { ink: string; mark: typeof IconError; word: string };

// The ink and the mark of each status a field shows. A message always draws both, and a word
// for a screen reader, so a status never leans on color alone. The word is the name of the
// status in `statuses.ts`, where the statuses live.
export const statusLooks = {
  error: {
    ink: "text-error-ink",
    mark: IconError,
    word: nameForStatus("error"),
  },
  warning: {
    ink: "text-warning-ink",
    mark: IconWarning,
    word: nameForStatus("warning"),
  },
  success: {
    ink: "text-success-ink",
    mark: IconSuccess,
    word: nameForStatus("success"),
  },
} as const satisfies Record<StatusKey, StatusLook>;

// The ink, the mark and the word of each of the four statuses: the three a field shows, and
// the note. A part that tells how something went reads them here, so every part draws a
// status the same way, and never by its color alone. Each key of `statuses` is here, or the
// types fail.
export const statusMarks = {
  ...statusLooks,
  note: { ink: "text-note-ink", mark: IconNote, word: nameForStatus("note") },
} as const satisfies Record<StatusName, StatusLook>;
