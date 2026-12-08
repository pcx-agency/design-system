import { Button } from "@pcx-agency/design-system/components/button";

import { buttonSizes } from "./button-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

// The button at each size, one cell for each. Every button is centered on the same line, so
// its words stand on one line across the cells and the heights can be compared.
export const ButtonSizes = function ButtonSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(buttonSizes.length)} sizes, and each height is a multiple of the unit of space.`}
      isFlush>
      <div className={`grow ${threeCells}`}>
        {buttonSizes.map((size, index) => (
          <article
            key={size.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex h-12 items-center">
              <Button size={size.key}>Get started</Button>
            </div>
            {/* The name and the height share a line, like a name and its share. */}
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
