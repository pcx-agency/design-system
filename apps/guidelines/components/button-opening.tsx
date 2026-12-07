import { color } from "@pcx-agency/design-system/color";
import { Button } from "@pcx-agency/design-system/components/button";

import { buttonColors, buttonLooks, buttonSizes } from "./button-data";
import { ComponentStage } from "./component-stage";
import { OpeningFacts, inWords } from "./opening-facts";

const heights = buttonSizes.map((size) => size.height);

const facts = [
  {
    term: "Heights",
    detail: `${Math.min(...heights)} to ${Math.max(...heights)}`,
  },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(buttonColors.length) },
  { term: "Looks", detail: inWords(buttonLooks.length) },
  { term: "Sizes", detail: inWords(buttonSizes.length) },
];

export const ButtonOpening = function ButtonOpening() {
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
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">Button</h1>
        </div>
      </div>
      <div className="col-start-1 flex flex-col justify-end border-t border-line px-frame-padding py-10 max-tablet:py-8">
        <p className="max-w-[30em] text-lead text-muted-ink">
          An action, in {inWords(buttonLooks.length).toLowerCase()} looks and{" "}
          {inWords(buttonColors.length).toLowerCase()} colors. It starts from
          ShadCN, and takes its colors, its type and its corners from{" "}
          <mark className="bg-transparent whitespace-nowrap text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
            the tokens
          </mark>
          .
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center border-t border-l border-line max-tablet:border-l-0">
        <ComponentStage size="h-[280px] w-full max-phone:h-60">
          <Button size="large">Start a project</Button>
        </ComponentStage>
        <figcaption className="mb-10 label max-tablet:mb-9">
          The button on its guides
        </figcaption>
      </figure>
      <OpeningFacts facts={facts} />
    </section>
  );
};
