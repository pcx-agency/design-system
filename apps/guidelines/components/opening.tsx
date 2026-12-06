import { color } from "@pcx-agency/design-system/color";

import { FlatMark } from "./logo";
import { OpeningFacts, inWords } from "./opening-facts";

const firstStep = color.steps[0];
const lastStep = color.steps[color.steps.length - 1];

const facts = [
  { term: "Brand colors", detail: inWords(color.brands.length) },
  { term: "Neutrals", detail: color.neutral.name },
  { term: "Scales", detail: inWords(color.brands.length + 1) },
  { term: "Shades", detail: `${firstStep} to ${lastStep}` },
  { term: "Themes", detail: "Dark and light" },
  { term: "Contrast floor", detail: "WCAG AA" },
];

export const Opening = function Opening() {
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
      <div className="col-start-1 px-frame-padding pt-22 pb-19 max-tablet:pt-16 max-tablet:pb-12">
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
        <h1 className="mt-7 -ml-[0.05em] text-display-large text-ink">Color</h1>
        <p className="mt-9 max-w-[30em] text-lead text-muted-ink">
          Four brand colors with{" "}
          <mark className="bg-transparent text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
            fixed codes
          </mark>
          , Slate for the neutrals, and a scale of shades for each.
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center gap-2 overflow-hidden border-l border-line px-frame-padding py-10 max-tablet:border-t max-tablet:border-l-0 max-tablet:pt-7 max-tablet:pb-9">
        <FlatMark />
        <figcaption className="label">The mark, flat, in one color</figcaption>
      </figure>
      <OpeningFacts facts={facts} />
    </section>
  );
};
