// The statuses a part can show: an error, a warning, a success and a note. A status says how
// something went. It is not a state such as hover, focus or disabled, which says what a part
// is doing.
//
// Which brand color a status takes is not typed here. It is the role named after the status
// in the tokens of each theme, such as error-ink, and that role is an alias of the ink of one
// brand color. The owner picked the colors on 2026-12-07, on a sample: an error takes Digital
// Pink, a warning takes Innovation Yellow, a success takes Deep Tech Purple and a note takes
// Electric Blue.

import { strengths } from "./strengths.ts";

export type Status = {
  key: string;
  name: string;
  // When a part shows this status.
  use: string;
};

// The keys are kept as they are typed, so a part that holds something for each status names
// every key, and a fifth status added here is missing there until it is added.
export const statuses = [
  {
    key: "error",
    name: "Error",
    use: "Something went wrong, and the person has to act. An action that deletes takes it too.",
  },
  {
    key: "warning",
    name: "Warning",
    use: "Nothing is wrong yet, but it may be soon.",
  },
  {
    key: "success",
    name: "Success",
    use: "It worked, and nothing more is needed.",
  },
  {
    key: "note",
    name: "Note",
    use: "Something worth knowing, with no hurry.",
  },
] as const satisfies readonly Status[];

// The key of a status, such as "error".
export type StatusName = (typeof statuses)[number]["key"];

// The name of a status, which is also the word a screen reader says for it.
export const nameForStatus = function nameForStatus(key: StatusName): string {
  return statuses.find((status) => status.key === key)?.name ?? key;
};

// The field behind a status is its ink at the quiet strength. It holds for every status in
// every theme, with no exception: the owner ruled on 2026-12-07 that a warning in the light
// theme follows it too, though its ink there is a brown and its field is no longer yellow.
export const statusWash = strengths.quiet.percent / 100;
