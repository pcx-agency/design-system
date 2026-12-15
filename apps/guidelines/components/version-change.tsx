import { ExampleIconArrowRight } from "./example-icons";

type PropsForVersionChange = {
  // The version the release leaves.
  before: string;
  // The version it reaches.
  after: string;
  // The ink of the version it reaches, as a class: the color of the kind of release.
  ink: string;
};

// A release, from the version it leaves to the version it reaches: both in the code family at
// one size, on one line, with the arrow between them in the middle of the numbers. The old
// version is muted, and the new one takes the color of its kind. The arrow only decorates, so
// a screen reader hears "to" in its place. The line never wraps: below the phone width the
// numbers step down to the heading size, and the arrow to its icon size, so it fits at 320.
export const VersionChange = function VersionChange({
  before,
  after,
  ink,
}: PropsForVersionChange) {
  return (
    <p className="flex items-center gap-4 font-mono text-title tracking-normal whitespace-nowrap max-phone:gap-3 max-phone:text-heading">
      <span className="text-muted-ink">{before}</span>
      <ExampleIconArrowRight className="size-6 shrink-0 text-muted-ink max-phone:size-5" />
      <span className="sr-only">to</span>
      <span className={ink}>{after}</span>
    </p>
  );
};
