import { Badge } from "@pcx.agency/design-system/components/badge";
import { ItemMedia } from "@pcx.agency/design-system/components/item";
import { Skeleton } from "@pcx.agency/design-system/components/skeleton";
import { Fragment } from "react";

import { storyReview } from "./project-story";
import { RowWords } from "./screen";
import { pageMarks } from "./story-marks";

// The rows of the review tool on the Empty, Skeleton and Spinner pages: a finding, and a page in
// the check of speed. Each is built from the parts of the design system: a tile for the mark of
// its page, Badges for what it is, and Skeleton fields of its own shape while it waits. The
// colors say the status as the roles do: Digital Pink for what fails, Innovation Yellow for a
// warning, Deep Tech Purple for what passes and Electric Blue for a note. Words say it too,
// never the color alone.

const { pages, speed } = storyReview;

type Finding = (typeof storyReview)["findings"][number];
type PageInCheck = (typeof speed)["results"][number];

// How serious a finding is, on the scale of PCX: critical, major or minor. Its name, and the
// color of its tile and its Badge.
export const severities = {
  critical: { name: "Critical", color: "digital-pink" },
  major: { name: "Major", color: "innovation-yellow" },
  minor: { name: "Minor", color: "electric-blue" },
} as const;

// The page of the store with the given name or key.
const pageNamed = function pageNamed(nameOrKey: string) {
  return (
    pages.find((page) => page.name === nameOrKey || page.key === nameOrKey) ??
    pages[0]
  );
};

type PropsForFindingRow = {
  finding: Finding;
};

// One finding of the review. Its tile shows the mark of its page, in the color of how serious
// it is. Then the finding in the reading size, with two Badges under it: how serious it is, and
// its page. At the end stands what it costs: the orders the store loses in a week. On a narrow
// row the cost moves under the Badges, and the finding takes two lines of its own, so every
// row keeps the height of its fields while it waits. A row is narrow under 672 pixels of its own
// width, never by the width of the window, so it draws its phone layout in a frame as wide as a
// phone, and its fields while it waits change at the same width.
export const FindingRow = function FindingRow({ finding }: PropsForFindingRow) {
  const page = pageNamed(finding.page);
  const Mark = pageMarks[page.key];
  const severity = severities[finding.severity];
  return (
    <li className="@container flex items-start gap-4 py-5">
      <ItemMedia variant="tile" color={severity.color} aria-hidden="true">
        <Mark />
      </ItemMedia>
      <div className="grid min-w-0 grow grid-cols-[minmax(0,2fr)_auto] items-start gap-x-8 gap-y-2 @max-2xl:grid-cols-1">
        <div className="min-w-0">
          <p className="truncate text-body text-ink @max-2xl:line-clamp-2 @max-2xl:h-[2lh] @max-2xl:whitespace-normal">
            {finding.title}
          </p>
          <div className="mt-2 flex h-6 items-center gap-2">
            <Badge color={severity.color} variant="soft" point>
              {severity.name}
            </Badge>
            <Badge color="ink" variant="outline">
              {page.name}
            </Badge>
          </div>
        </div>
        <p className="flex flex-col items-end @max-2xl:flex-row @max-2xl:items-baseline @max-2xl:gap-1">
          <span className="text-heading text-ink tabular-nums @max-2xl:text-small @max-2xl:font-semi-bold">
            {finding.cost}
          </span>{" "}
          <span className="text-small whitespace-nowrap text-muted-ink">
            orders lost a week
          </span>
        </p>
      </div>
    </li>
  );
};

// The widths of the lines of the findings while they wait, so the fields read as findings of
// different lengths. A narrow screen shows a second, shorter line for each.
const titleWidths = [
  ["w-96", "w-40"],
  ["w-80", "w-48"],
  ["w-88", "w-36"],
  ["w-72", "w-44"],
] as const;

type PropsForWaitingFindingRow = {
  // The place of the row in the list, which picks the widths of its lines.
  index: number;
};

// A finding on its way: a field for each piece of the row, in the place and at the height that
// piece takes when it arrives, so nothing moves when the words come.
export const WaitingFindingRow = function WaitingFindingRow({
  index,
}: PropsForWaitingFindingRow) {
  const [first, second] =
    titleWidths[index % titleWidths.length] ?? titleWidths[0];
  return (
    <li className="@container flex items-start gap-4 py-5">
      <Skeleton className="size-10 shrink-0" />
      <div className="grid min-w-0 grow grid-cols-[minmax(0,2fr)_auto] items-start gap-x-8 gap-y-2 @max-2xl:grid-cols-1">
        <div className="min-w-0">
          <span className="flex h-(--text-body--line-height) items-center">
            <Skeleton className={`h-4 max-w-full ${first}`} />
          </span>
          <span className="hidden h-(--text-body--line-height) items-center @max-2xl:flex">
            <Skeleton className={`h-4 max-w-full ${second}`} />
          </span>
          <div className="mt-2 flex h-6 items-center gap-2">
            <Skeleton className="h-6 w-20 rounded-pill" />
            <Skeleton className="h-6 w-24 rounded-pill" />
          </div>
        </div>
        <div className="flex flex-col items-end @max-2xl:flex-row @max-2xl:items-center @max-2xl:gap-1.5">
          <span className="flex h-(--text-heading--line-height) items-center @max-2xl:h-(--text-small--line-height)">
            <Skeleton className="h-5 w-8 @max-2xl:h-3.5 @max-2xl:w-6" />
          </span>
          <span className="flex h-(--text-small--line-height) items-center">
            <Skeleton className="h-3.5 w-28" />
          </span>
        </div>
      </div>
    </li>
  );
};

// What a load time says, by the limits of the check: its name, the color of its Badge and the
// fill of its bar.
const verdicts = {
  good: { name: "Good", color: "deep-tech-purple", fill: "bg-success-ink" },
  slow: { name: "Slow", color: "innovation-yellow", fill: "bg-warning-ink" },
  tooSlow: { name: "Too slow", color: "digital-pink", fill: "bg-error-ink" },
} as const;

// The limits of the check, in seconds, and the time a full bar stands for.
const limitForGood = 2.5;
const limitForSlow = 4;
const secondsInBar = 8;

const verdictOf = function verdictOf(seconds: number) {
  if (seconds <= limitForGood) {
    return verdicts.good;
  }
  return seconds <= limitForSlow ? verdicts.slow : verdicts.tooSlow;
};

type PropsForRowInCheck = {
  result: PageInCheck;
  // True once the check has ended. Before that, the row says it is not checked.
  isChecked: boolean;
};

// One page in the check of speed: the mark of the page in a tile, its name and its path. Before
// the check ends, a quiet Badge says it is not checked. After it, the time the page took, a bar
// of that time out of eight seconds, and a Badge that says whether it is good, slow or too slow,
// in its color. The end keeps one height in both states, so the row never moves. On a narrow
// screen the end stands under the name.
export const RowInCheck = function RowInCheck({
  result,
  isChecked,
}: PropsForRowInCheck) {
  const page = pageNamed(result.key);
  const Mark = pageMarks[page.key];
  const verdict = verdictOf(result.seconds);
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-5">
      <ItemMedia variant="tile" aria-hidden="true">
        <Mark />
      </ItemMedia>
      <div className="min-w-0 grow">
        <RowWords
          name={page.name}
          detail={<code className="code">{page.path}</code>}
        />
      </div>
      <div className="flex h-6 w-88 items-center justify-end gap-4 max-narrow:w-full max-narrow:pl-14">
        {isChecked ? (
          <Fragment>
            <span className="w-12 shrink-0 font-mono text-small text-ink tabular-nums">
              {result.seconds.toFixed(1)} s
            </span>
            <span
              className="h-1.5 grow overflow-hidden rounded-pill bg-ink/quiet"
              aria-hidden="true">
              <span
                className={`block h-full rounded-pill ${verdict.fill}`}
                style={{ width: `${(result.seconds / secondsInBar) * 100}%` }}
              />
            </span>
            <span className="flex w-24 shrink-0 justify-end">
              <Badge color={verdict.color} variant="soft" point>
                {verdict.name}
              </Badge>
            </span>
          </Fragment>
        ) : (
          <Badge color="ink" variant="outline">
            {speed.none}
          </Badge>
        )}
      </div>
    </li>
  );
};
