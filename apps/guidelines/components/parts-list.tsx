import Link from "next/link";

import { parts } from "./parts";

// The columns of every section, so the line between the name and the note continues the line
// of the sections under the list. Below the laptop width the name steps down a size, so the
// longest one fits its column. Below the tablet width the note moves under the name.
const columns =
  "grid grid-cols-[minmax(264px,2fr)_minmax(0,6fr)] max-tablet:grid-cols-1";

// The list of the parts, one link for each. The whole row is the target and the line of
// focus is the Button's, drawn inside the row so no neighbor hides it. The lines stand
// between the rows only.
export const PartsList = function PartsList() {
  return (
    <section id="parts" className="rule" aria-labelledby="parts-title">
      <h2 id="parts-title" className="sr-only">
        Parts
      </h2>
      <ul className="divide-y divide-line">
        {parts.map((part) => (
          <li key={part.id}>
            <Link
              href={`/components/${part.id}`}
              className={`group relative min-h-16 items-stretch outline-focus transition-colors duration-motion focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-focus-in-4 ${columns}`}>
              <span className="flex items-center border-r border-line px-frame-padding py-5 text-title whitespace-nowrap text-ink max-laptop:text-heading max-tablet:border-r-0 max-tablet:pt-5 max-tablet:pb-1 max-tablet:text-title max-tablet:whitespace-normal">
                {part.name}
              </span>
              <span className="flex items-center py-5 pr-[calc(var(--frame-padding)+12px+16px)] pl-frame-padding text-reading text-muted-ink max-tablet:pt-0 max-tablet:pr-[calc(var(--frame-padding)+12px+16px)]">
                {part.note}
              </span>
              <i
                className="absolute top-1/2 right-frame-padding point -translate-y-1/2 text-frame-ink transition-colors duration-motion group-hover:text-highlight group-focus-visible:text-highlight"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
