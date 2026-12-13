import { Badge } from "@pcx-agency/design-system/components/badge";

// The four parts of the accepted positioning statement. Read in order, `first` and `rest` give
// the statement word for word. Each part takes one brand color, for its underline in the
// specimen and its label, and leads to one accepted line of the brand core, with its place.
const parts = [
  {
    label: "Audience",
    first: "For",
    rest: " business owners who sell online",
    ink: "text-electric-blue-ink",
    color: "electric-blue" as const,
    dot: "bg-electric-blue-ink",
    highlight:
      "[--role-highlight:var(--role-electric-blue-ink)] [--part-wash:var(--role-electric-blue-fill)]",
    leadsTo: "The owner leads every text, so “you” comes before “we”.",
    from: "Voice",
  },
  {
    label: "Problem",
    first: "and",
    rest: " lose sales to problems in how their websites were built,",
    ink: "text-digital-pink-ink",
    color: "digital-pink" as const,
    dot: "bg-digital-pink-ink",
    highlight:
      "[--role-highlight:var(--role-digital-pink-ink)] [--part-wash:var(--role-digital-pink-fill)]",
    leadsTo: "A problem is named with its cost, never with fear.",
    from: "Voice, never",
  },
  {
    label: "Category",
    first: "PCX",
    rest: " is the web engineering agency",
    ink: "text-deep-tech-purple-ink",
    color: "deep-tech-purple" as const,
    dot: "bg-deep-tech-purple-ink",
    highlight:
      "[--role-highlight:var(--role-deep-tech-purple-ink)] [--part-wash:var(--role-deep-tech-purple-ink)]",
    leadsTo: "PCX is a web engineering agency.",
    from: "Category",
  },
  {
    label: "Difference",
    first: "that",
    rest: " finds the cause before it proposes any work. Then it builds or re-engineers the website from the foundation, where theme changes, plugins and quick patches can’t reach.",
    ink: "text-innovation-yellow-ink",
    color: "innovation-yellow" as const,
    dot: "bg-innovation-yellow-ink",
    highlight:
      "[--role-highlight:var(--role-innovation-yellow-ink)] [--part-wash:var(--role-innovation-yellow-fill)]",
    leadsTo: "The diagnosis comes before the work.",
    from: "Voice, always",
  },
];

// Lines between the four cells: four columns, then two on a tablet, then one on a phone.
const borders = [
  "",
  "border-l max-phone:border-l-0 max-phone:border-t",
  "border-l max-tablet:border-l-0 max-tablet:border-t",
  "border-l max-tablet:border-t max-phone:border-l-0",
];

// The positioning statement as a specimen, the way the Logo page shows the construction of the
// mark: the statement once, large, across the full width, each of its four parts highlighted
// in a brand color of its own, a light wash inside a thin dashed line. A legend over it names
// the four highlights, so nothing stands between the lines and the specimen is the same at
// every width. Under it, one cell for each part: its name, and the accepted line of the brand
// core it leads to.
export const CorePositioning = function CorePositioning() {
  return (
    <section
      id="positioning"
      className="rule"
      aria-labelledby="positioning-title">
      <div className="px-frame-padding pt-14 max-tablet:pt-10">
        <h2 id="positioning-title" className="text-title text-ink">
          Positioning
        </h2>
        <p className="mt-3.5 max-w-[34em] text-body text-pretty text-muted-ink">
          The one statement every PCX text starts from, and its four parts.
        </p>
      </div>
      <figure className="px-frame-padding pt-12 pb-20 max-tablet:pt-9 max-tablet:pb-14">
        {/* The legend: the highlight of each part, small, beside its name. */}
        <figcaption>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {parts.map((part) => (
              <li
                key={part.label}
                className={`flex items-center gap-2.5 label ${part.ink} ${part.highlight}`}>
                <i
                  className="h-4 w-6 rounded-sm border border-dashed border-(color:--role-highlight) bg-(color:--part-wash)/strong"
                  aria-hidden="true"
                />
                {part.label}
              </li>
            ))}
          </ul>
        </figcaption>
        <p className="mt-9 max-w-[26em] text-[clamp(22px,3.6vw,52px)] leading-[1.75] font-bold tracking-[-0.04em] text-ink max-tablet:mt-7">
          {parts.map((part, index) => (
            <span key={part.label}>
              {index === 0 ? null : " "}
              <mark
                className={`rounded-control border border-dashed border-(color:--role-highlight) bg-(color:--part-wash)/strong box-decoration-clone px-[0.22em] py-[0.08em] text-ink ${part.highlight}`}>
                {/* The part is named for a screen reader, which the colors do not reach. */}
                <span className="sr-only">{part.label}: </span>
                {part.first}
                {part.rest}
              </mark>
            </span>
          ))}
        </p>
      </figure>
      <dl className="grid grid-cols-4 border-t border-line max-tablet:grid-cols-2 max-phone:grid-cols-1">
        {parts.map((part, index) => (
          <div
            key={part.label}
            className={`flex flex-col border-line px-frame-padding pt-7 pb-9 max-roomy:px-6 max-tablet:px-frame-padding ${borders[index] ?? ""}`}>
            <dt>
              <Badge point color={part.color}>
                {part.label}
              </Badge>
            </dt>
            <dd className="mt-4 grow text-heading text-pretty text-ink">
              {part.leadsTo}
            </dd>
            <dd className="mt-6 label">{part.from}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
