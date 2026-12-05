import { color } from "@pcx-agency/design-system/color";

import { FlatMark } from "./logo";

const numberWords: Record<number, string> = {
  2: "Two",
  4: "Four",
  5: "Five",
  6: "Six",
};

const inWords = function inWords(count: number): string {
  return numberWords[count] ?? String(count);
};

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

// Lines between the facts: six columns, then three on a tablet, then two on a phone.
const factBorders = [
  "max-tablet:border-l-0 max-phone:border-l-0",
  "border-l max-tablet:border-l max-phone:border-l",
  "border-l max-tablet:border-l max-phone:border-l-0 max-phone:border-t",
  "border-l max-tablet:border-l-0 max-tablet:border-t max-phone:border-l",
  "border-l max-tablet:border-l max-tablet:border-t max-phone:border-l-0",
  "border-l max-tablet:border-l max-tablet:border-t max-phone:border-l",
];

const factPadding = [
  "px-(--pad) max-roomy:pl-(--pad) max-roomy:pr-4 max-tablet:px-(--pad)",
  "px-(--pad) max-roomy:px-4 max-tablet:px-(--pad)",
];

export const Opening = function Opening() {
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
      <div className="col-start-1 px-(--pad) pt-22 pb-19 max-tablet:pt-16 max-tablet:pb-12">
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
        <h1 className="mt-7 -ml-[0.05em] text-[clamp(96px,14vw,208px)] leading-[0.84] font-bold tracking-[-0.06em] text-ink">
          Color
        </h1>
        <p className="mt-9 max-w-[30em] text-[19px] leading-[30px] text-muted-ink">
          Four brand colors with{" "}
          <mark className="bg-transparent text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
            fixed codes
          </mark>
          , Slate for the neutrals, and a scale of shades for each.
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center gap-2 overflow-hidden border-l border-line px-(--pad) py-10 max-tablet:border-t max-tablet:border-l-0 max-tablet:pt-7 max-tablet:pb-9">
        <FlatMark />
        <figcaption className="label">The mark, flat, in one color</figcaption>
      </figure>
      <dl className="col-span-full grid grid-cols-6 border-t border-line max-tablet:grid-cols-3 max-phone:grid-cols-2">
        {facts.map((fact, index) => (
          <div
            key={fact.term}
            className={`grid justify-start gap-1.5 border-line pt-[18px] pb-5 ${factBorders[index] ?? ""} ${factPadding[index === 0 ? 0 : 1]}`}>
            <dt className="label">{fact.term}</dt>
            <dd className="text-[17px] leading-6 font-semibold tracking-[-0.01em] text-ink max-roomy:text-[15px] max-roomy:leading-[22px] max-tablet:text-[17px] max-tablet:leading-6">
              {fact.detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
