import { color } from "@pcx-agency/design-system/color";
import { Separator } from "@pcx-agency/design-system/components/separator";

import { ComponentStage } from "./component-stage";
import { OpeningFacts, inWords } from "./opening-facts";
import { segmentSpan, hairlineWeight, separatorLooks } from "./separator-data";

const facts = [
  { term: "Weight", detail: `${hairlineWeight} pixel` },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Looks", detail: inWords(separatorLooks.length) },
  { term: "Directions", detail: inWords(2) },
  { term: "Dash", detail: `${segmentSpan} pixels` },
];

export const SeparatorOpening = function SeparatorOpening() {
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
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">Separator</h1>
        </div>
      </div>
      <div className="col-start-1 flex flex-col justify-end border-t border-line px-frame-padding py-10 max-tablet:py-8">
        <p className="max-w-[30em] text-lead text-muted-ink">
          A hairline between two things, solid or dashed. It starts from ShadCN,
          and takes its colors and its weight from{" "}
          <mark className="bg-transparent whitespace-nowrap text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
            the tokens
          </mark>
          .
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center border-t border-l border-line max-tablet:border-l-0">
        <ComponentStage size="h-[280px] w-full max-phone:h-60">
          <div className="flex w-56 flex-col gap-4 text-ink">
            <p className="text-sub-heading">Save changes</p>
            <Separator variant="strong" />
            <p className="text-sub-heading">Share a link</p>
          </div>
        </ComponentStage>
        <figcaption className="mb-10 label max-tablet:mb-9">
          The separator on its guides
        </figcaption>
      </figure>
      <OpeningFacts facts={facts} />
    </section>
  );
};
