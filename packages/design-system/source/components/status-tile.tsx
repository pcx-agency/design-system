import { classNames } from "../class-names.ts";

import {
  IconSignError,
  IconSignNote,
  IconSignSuccess,
  IconSignWarning,
} from "./icons.tsx";
import { Spinner } from "./spinner.tsx";
import { statusMarks } from "./status-marks.tsx";
import type { StatusName } from "./status-marks.tsx";

// The sign of each status, alone: the tile is its shape.
const signs = {
  error: IconSignError,
  warning: IconSignWarning,
  success: IconSignSuccess,
  note: IconSignNote,
} as const satisfies Record<StatusName, typeof IconSignError>;

// The tile: a square of 28 pixels, washed in the ink it is given: at 16 percent in the light
// theme, and at 24 in the dark one, where a wash of the same strength reads weaker. Its corner
// is the corner of a control, one step of space smaller, so a small square does not turn round.
const tileClasses =
  "flex size-7 shrink-0 items-center justify-center rounded-control-in-1 bg-current/24 light:bg-current/strong";

// What stands in a tile is 16 pixels, in the ink of the tile: tone on tone.
const classesInTile = "size-4";

export type StatusTileProps = {
  status: StatusName;
  // Classes from outside win over the tile's own.
  className?: string;
};

// The tile a part draws a status in: one small square in a tint of the color of the status,
// with the sign of the status in that color, so it sits in the part and does not shout over
// the words. The Alert and the Toast both draw it, so a status looks the same on each. The
// sign is hidden from a screen reader, which reads the unseen word of the status in its place,
// so a status is never shown by color alone.
export const StatusTile = function StatusTile({
  status,
  className,
}: StatusTileProps) {
  const Sign = signs[status];
  const { ink, word } = statusMarks[status];
  return (
    <span
      data-slot="status-tile"
      data-status={status}
      className={classNames(tileClasses, ink, className)}>
      <Sign className={classesInTile} />
      <span className="sr-only">{word}: </span>
    </span>
  );
};

export type WaitingTileProps = {
  className?: string;
};

// The tile of work under way, which has no status yet: the same square in Electric Blue, the
// color of what is active, with the spinner in place of a sign. The words beside it say what is
// under way, so the spinner has an empty label and a screen reader hears the words once.
export const WaitingTile = function WaitingTile({
  className,
}: WaitingTileProps) {
  return (
    <span
      data-slot="status-tile"
      data-status="waiting"
      className={classNames(tileClasses, "text-electric-blue-ink", className)}>
      <Spinner label="" className={classesInTile} />
    </span>
  );
};
