import type { ChangeForScroll } from "./scroll-area-data";

type PropsForChangeLines = {
  change: ChangeForScroll;
};

// The words of one change: its name, and who changed it under the name, with no room between
// the two lines. On a phone the day joins the second line, so the name keeps the full width of
// the row and stands on one line.
export const ChangeLines = function ChangeLines({
  change,
}: PropsForChangeLines) {
  const day = change.when.charAt(0).toLowerCase() + change.when.slice(1);
  return (
    <span className="grid min-w-0 flex-1">
      <span className="flex items-baseline justify-between gap-6">
        <span className="text-body text-ink">{change.name}</span>
        <span className="shrink-0 text-small text-muted-ink max-phone:hidden">
          {change.when}
        </span>
      </span>
      <span className="text-small text-muted-ink max-phone:hidden">
        Edited by {change.editor}
      </span>
      <span className="text-small text-muted-ink phone:hidden">
        {change.editor}, {day}
      </span>
    </span>
  );
};

type PropsForChangesForScroll = {
  changes: readonly ChangeForScroll[];
};

// The changes to the project as a list: the name of each, who changed it under the name, and
// when at the end, on the line of the name. Its rows are parted by dashed lines. The area it
// stands in keeps the room for its bar, so the list runs to its own edges.
export const ChangesForScroll = function ChangesForScroll({
  changes,
}: PropsForChangesForScroll) {
  return (
    <ul className="dash-between">
      {changes.map((change) => (
        <li key={change.name} className="flex py-4 first:pt-0 last:pb-0">
          <ChangeLines change={change} />
        </li>
      ))}
    </ul>
  );
};
