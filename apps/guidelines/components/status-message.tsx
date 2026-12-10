import { statusLooks } from "@pcx-agency/design-system/components/status-marks";
import type { StatusKey } from "@pcx-agency/design-system/components/status-marks";
import type { ReactNode } from "react";

type StatusMessageProps = {
  // The ID a control names to be described by the message.
  id: string;
  status: StatusKey;
  children: ReactNode;
};

// The message of a status, drawn as the Field part draws it: the mark of the status in a box one
// line high, so it is centered on the first line, then the words, in the ink of the status. The
// word of the status is read before the words and is never seen, as in the Field: the mark
// says it to the eye, and a color is never the only sign. It stands as far under what it
// follows as a stacked field puts it under its control: under a field it follows the field,
// and under a small control it follows the description.
export const StatusMessage = function StatusMessage({
  id,
  status,
  children,
}: StatusMessageProps) {
  const Mark = statusLooks[status].mark;
  return (
    <p
      id={id}
      className={`mt-2 flex gap-1.5 text-small ${statusLooks[status].ink}`}>
      <span className="flex h-(--text-small--line-height) shrink-0 items-center">
        <Mark className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="sr-only">{statusLooks[status].word}: </span>
        {children}
      </span>
    </p>
  );
};
