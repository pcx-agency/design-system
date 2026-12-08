import { Toggle } from "@pcx-agency/design-system/components/toggle";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";
import { toggleSizes } from "./toggle-data";

// The toggle at each size, one cell for each. Every toggle is centered on the same line, so
// its words stand on one line across the cells and the heights can be compared. They are the
// heights of the button.
export const ToggleSizes = function ToggleSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(toggleSizes.length)} sizes, the same as the button. Each height is a multiple of the unit of space.`}
      isFlush>
      <div className={`grow ${threeCells}`}>
        {toggleSizes.map((size, index) => (
          <article
            key={size.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex h-12 items-center">
              <Toggle size={size.key} defaultPressed>
                Show grid
              </Toggle>
            </div>
            <div className="mt-8 flex items-baseline justify-between gap-3">
              <h3 className="text-heading text-ink">{size.name}</h3>
              <p className="text-heading text-ink tabular-nums">
                {size.height}px
              </p>
            </div>
            <div className="mt-1 flex">
              <CopyButton code={`size="${size.key}"`} align="start" />
            </div>
            <p className="mt-4 text-body text-pretty text-muted-ink">
              {size.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
};
