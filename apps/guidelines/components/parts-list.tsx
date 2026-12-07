import { countOf, parts, partsPlanned } from "./parts";

// The same two halves as the opening above, so the line between them continues its center
// line. Below the tablet width the note moves under the name.
const columns = "grid grid-cols-2 max-tablet:grid-cols-1";

// The list of the parts, one link for each. The whole row is the target and the line of
// focus is the Button's, drawn inside the row so no neighbor hides it. The lines stand
// between the rows only.
export const PartsList = function PartsList() {
  return (
    <section id="parts" className="rule" aria-labelledby="parts-title">
      <h2 id="parts-title" className="sr-only">
        Parts
      </h2>
      <div className={columns}>
        <p className="border-r border-line px-frame-padding pt-9 pb-5 label tabular-nums max-tablet:border-r-0 max-tablet:pb-4">
          {countOf(parts.length)} of {countOf(partsPlanned)} parts built
        </p>
        <span className="max-tablet:hidden" aria-hidden="true" />
      </div>
      <ul className="divide-y divide-line">
        {parts.map((part) => (
          <li key={part.id}>
            <a
              href={`/components/${part.id}`}
              className={`group relative min-h-16 items-stretch transition-colors duration-140 focus-visible:outline-(length:--line-strong) focus-visible:-outline-offset-3 focus-visible:outline-focus ${columns}`}>
              <span className="flex items-center border-r border-line px-frame-padding py-5 text-title whitespace-nowrap text-ink max-tablet:border-r-0 max-tablet:pt-5 max-tablet:pb-1 max-tablet:whitespace-normal">
                {part.name}
              </span>
              <span className="flex items-center py-5 pr-[calc(var(--frame-padding)+12px+16px)] pl-frame-padding text-body text-muted-ink max-tablet:pt-0 max-tablet:pr-[calc(var(--frame-padding)+12px+16px)]">
                {part.note}
              </span>
              <i
                className="absolute top-1/2 right-frame-padding point -translate-y-1/2 text-frame-ink transition-colors duration-140 group-hover:text-highlight group-focus-visible:text-highlight"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
