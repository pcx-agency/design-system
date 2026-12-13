import { Badge } from "@pcx-agency/design-system/components/badge";
import {
  Marker,
  MarkerPhrase,
  markerColors,
  markerSurface,
} from "@pcx-agency/design-system/components/marker";
import type { MarkerColor } from "@pcx-agency/design-system/components/marker";

// What stands under PCX, from the accepted brand architecture: the two services, the two
// books, and the project with what belongs to it.
const branches: {
  label: string;
  color: Exclude<MarkerColor, "slate">;
  // The name of the branch itself, where it has one.
  lead?: string;
  // `lines` breaks a long name where it reads best, so each line takes its own highlight.
  names: { name: string; lines?: string[]; kind?: string }[];
}[] = [
  {
    label: "Services",
    color: "electric-blue",
    names: [{ name: "The Second Opinion" }, { name: "Built to Perform" }],
  },
  {
    label: "Products",
    color: "innovation-yellow",
    names: [
      { name: "Is your website failing?", kind: "Book" },
      {
        name: "The Anatomy of a Failing Website",
        lines: ["The Anatomy of a", "Failing Website"],
        kind: "Book",
      },
    ],
  },
  {
    label: "Project",
    color: "digital-pink",
    lead: "PalestinianCauses",
    names: [
      { name: "A Human But From Gaza", kind: "Its book" },
      { name: "The Truth Museum", kind: "Its archive" },
    ],
  },
];

// How the names are written. Read in order, `before`, `marked` and `after` give each accepted
// line word for word.
const rules: {
  before: string;
  marked: string;
  after: string;
  color: MarkerColor;
}[] = [
  {
    before: "Each name is written ",
    marked: "exactly as it is",
    after: ", and its first mention on a page says it comes from PCX.",
    color: "electric-blue",
  },
  {
    before: "PalestinianCauses is a project under PCX, written as ",
    marked: "one word",
    after: ".",
    color: "digital-pink",
  },
  {
    before:
      "The free sample has no name of its own. It is written with the book’s title and the word “sample”, for example: ",
    marked: "The Anatomy of a Failing Website, sample",
    after: ".",
    color: "innovation-yellow",
  },
];

// The type of a name under PCX: one size for every service, product and project.
const nameType =
  "text-[clamp(24px,2.4vw,34px)] leading-[1.08] font-extra-bold tracking-[-0.045em] text-balance text-ink";

// A name under PCX: each of its lines in a tight highlight of its own, stacked with an even
// gap, so a long name never runs its highlight into the line above.
const Name = function Name({
  color,
  lines,
}: {
  color: MarkerColor;
  lines: string[];
}) {
  return (
    <p className={`flex flex-col items-start gap-1.5 ${nameType}`}>
      {lines.map((line) => (
        <Marker key={line} color={color} form="tight">
          {line}
        </Marker>
      ))}
    </p>
  );
};

const panel = `rounded-field ${markerSurface}`;

// The brand architecture as a drawing of itself: PCX in one wide highlight on top, and under
// it, joined by dashed lines, three open columns for the services, the products and the
// project. Under the drawing, the three lines on how the names are written.
export const CoreArchitecture = function CoreArchitecture() {
  return (
    <section
      id="architecture"
      className="rule"
      aria-labelledby="architecture-title">
      <div className="px-frame-padding pt-14 pb-12 max-tablet:pt-10 max-tablet:pb-9">
        <h2 id="architecture-title" className="text-title text-ink">
          Brand architecture
        </h2>
        <p className="mt-3.5 max-w-[34em] text-body text-pretty text-muted-ink">
          The services and the products carry their own names.
        </p>
      </div>

      <div className="border-t border-line px-frame-padding pt-frame-padding">
        <div
          className={`@container flex flex-col items-center gap-8 px-8 py-14 text-center max-tablet:gap-6 max-tablet:py-10 ${panel} ${markerColors["deep-tech-purple"]}`}>
          <Badge point color="deep-tech-purple">
            The main brand
          </Badge>
          <p className="text-[min(24cqi,220px)] leading-[0.82] font-extra-bold tracking-[-0.02em] text-ink">
            PCX
          </p>
          <p className="max-w-[20em] text-heading text-balance text-ink max-tablet:text-sub-heading">
            PCX is the main brand, always written in capitals.
          </p>
        </div>
      </div>

      {/* The lines that join PCX to the three columns under it: one down from its middle,
          one across to the middles of the columns, and one down into each. On a narrow
          screen the columns stand one under the other, so one line runs down alone. */}
      <div
        className="relative h-14 [--tree:var(--role-deep-tech-purple-ink)] max-tablet:h-10"
        aria-hidden="true">
        <i className="absolute top-0 left-1/2 h-1/2 border-l border-dashed border-(color:--tree) max-tablet:h-full" />
        <i className="absolute top-1/2 right-[calc(100%/6)] left-[calc(100%/6)] border-t border-dashed border-(color:--tree) max-tablet:hidden" />
        <div className="absolute inset-x-0 top-1/2 bottom-0 grid grid-cols-3 max-tablet:hidden">
          {branches.map((branch) => (
            <i
              key={branch.label}
              className="mx-auto h-full border-l border-dashed border-(color:--tree)"
            />
          ))}
        </div>
      </div>

      {/* What stands under PCX, in three open columns of the section's own grid, with no
          panel around them: each names its kind, then its names in big type, each in a
          highlight of its color. */}
      <ul className="grid grid-cols-3 border-t border-line max-tablet:grid-cols-1">
        {branches.map((branch, index) => (
          <li
            key={branch.label}
            className={`border-line px-frame-padding pt-10 pb-12 max-roomy:px-6 max-tablet:px-frame-padding max-tablet:pt-8 max-tablet:pb-10 ${index === 0 ? "" : "border-l max-tablet:border-t max-tablet:border-l-0"}`}>
            <Badge point color={branch.color}>
              {branch.label}
            </Badge>
            {branch.lead === undefined ? (
              // Services and products: their names, one under the other. Names alone stand
              // close; a name with its kind under it takes a little more room.
              <ul
                className={`mt-9 flex flex-col ${branch.names.some((item) => item.kind !== undefined) ? "gap-8" : "gap-5"}`}>
                {branch.names.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col items-start gap-1.5">
                    <Name
                      color={branch.color}
                      lines={item.lines ?? [item.name]}
                    />
                    {item.kind === undefined ? null : (
                      <Badge color="ink">{item.kind}</Badge>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              // The project: its own name in a highlight, and what belongs to it under it,
              // smaller and without a highlight.
              <div className="mt-9">
                <Name color={branch.color} lines={[branch.lead]} />
                <ul className="mt-8 flex flex-col gap-6">
                  {branch.names.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-col items-start gap-1.5">
                      <span className="text-heading font-bold text-balance text-ink">
                        {item.name}
                      </span>
                      {item.kind === undefined ? null : (
                        <Badge color="ink">{item.kind}</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="border-t border-line px-frame-padding pt-12 pb-10 max-tablet:pt-9 max-tablet:pb-8">
        <h3 className="text-title text-ink">How the names are written</h3>
      </div>
      <ul className="grid grid-cols-3 border-t border-line max-tablet:grid-cols-1">
        {rules.map((rule, index) => (
          <li
            key={rule.marked}
            className={`border-line px-frame-padding pt-9 pb-11 text-heading leading-[1.6] text-pretty text-ink max-roomy:px-6 max-tablet:px-frame-padding ${index === 0 ? "" : "border-l max-tablet:border-t max-tablet:border-l-0"}`}>
            {rule.before}
            <MarkerPhrase
              color={rule.color}
              marked={rule.marked}
              after={rule.after}
            />
          </li>
        ))}
      </ul>
    </section>
  );
};
