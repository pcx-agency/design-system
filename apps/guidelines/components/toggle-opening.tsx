import { color } from "@pcx-agency/design-system/color";
import { Toggle } from "@pcx-agency/design-system/components/toggle";

import { ComponentStage } from "./component-stage";
import { OpeningFacts, inWords } from "./opening-facts";
import { toggleColors, toggleLooks, toggleSizes } from "./toggle-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(toggleColors.length) },
  { term: "Looks", detail: inWords(toggleLooks.length) },
  { term: "Sizes", detail: inWords(toggleSizes.length) },
  { term: "States", detail: "Two" },
];

export const ToggleOpening = function ToggleOpening() {
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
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
        <div className="@container">
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">Toggle</h1>
        </div>
      </div>
      <div className="col-start-1 flex flex-col justify-end border-t border-line px-frame-padding py-10 max-tablet:py-8">
        <p className="max-w-[30em] text-lead text-muted-ink">
          A button with two states, on and off. It stands at the height of a
          button, and when it is on it shows its fill.
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center border-t border-l border-line max-tablet:border-l-0">
        <ComponentStage size="h-[280px] w-full max-phone:h-60">
          <Toggle size="large" defaultPressed>
            Show grid
          </Toggle>
        </ComponentStage>
        <figcaption className="mb-10 label max-tablet:mb-9">
          The toggle on its guides
        </figcaption>
      </figure>
      <OpeningFacts facts={facts} />
    </section>
  );
};
