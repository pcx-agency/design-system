import { color } from "@pcx-agency/design-system/color";
import { typography } from "@pcx-agency/design-system/typography";

import { OpeningFacts, inWords } from "./opening-facts";
import { TypeFigure } from "./type-figure";

// The weights the system uses. The display weight points at one of them, so it isn't counted twice.
const ownWeights = typography.weights.filter((weight) => weight.alias === null);

const sizes = typography.styles.flatMap((style) => [
  style.smallest ?? style.size,
  style.size,
]);

const [sans, mono] = typography.families;

const facts = [
  { term: "Typeface", detail: sans?.stack[0] ?? "" },
  { term: "Code", detail: mono?.stack[0] ?? "" },
  { term: "Weights", detail: inWords(ownWeights.length) },
  { term: "Styles", detail: inWords(typography.styles.length) },
  {
    term: "Sizes",
    detail: `${Math.min(...sizes)} to ${Math.max(...sizes)}`,
  },
  { term: "Grid", detail: "Even pixels" },
];

export const TypeOpening = function TypeOpening() {
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
      {/* A long title takes the full row, so it stands as large as a short one does beside its figure. */}
      <div className="col-span-full px-frame-padding pt-22 pb-12 max-tablet:pt-16 max-tablet:pb-9">
        <p className="flex items-center gap-3 label text-soft-ink">
          <span className="inline-flex gap-[3px]" aria-hidden="true">
            {color.brands.map((brand) => (
              <i
                key={brand.key}
                className="size-2.5 rounded-full inner-ring"
                style={{ backgroundColor: brand.css }}
              />
            ))}
          </span>
          Brand guidelines
        </p>
        {/* The display style is sized by the width of this block, so the long title always fits. */}
        <div className="@container">
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">
            Typography
          </h1>
        </div>
      </div>
      <div className="col-start-1 flex flex-col justify-end border-t border-line px-frame-padding py-10 max-tablet:py-8">
        <p className="max-w-[30em] text-lead text-muted-ink">
          {sans?.stack[0]} in {inWords(ownWeights.length).toLowerCase()} weights
          and {inWords(typography.styles.length).toLowerCase()} styles, each one
          sized in{" "}
          <mark className="bg-transparent whitespace-nowrap text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
            even pixels
          </mark>
          .
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center gap-2 overflow-hidden border-t border-l border-line px-frame-padding py-10 max-tablet:border-l-0 max-tablet:pt-7 max-tablet:pb-9">
        <TypeFigure />
        <figcaption className="mt-4 label">
          The letters on their lines
        </figcaption>
      </figure>
      <OpeningFacts facts={facts} />
    </section>
  );
};
