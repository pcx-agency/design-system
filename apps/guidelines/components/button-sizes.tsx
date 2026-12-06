import { Button } from "@pcx-agency/design-system/components/button";

import { buttonSizes } from "./button-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";

// Lines between the cells: three columns, then one below the narrow width.
export const bordersBetween = [
  "",
  "border-l max-narrow:border-t max-narrow:border-l-0",
  "border-l max-narrow:border-t max-narrow:border-l-0",
];

export const cell = "border-line px-frame-padding py-14 max-tablet:py-9";

// The button at each size, one cell for each. Every button stands on the same line, so the
// heights can be compared.
export const ButtonSizes = function ButtonSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(buttonSizes.length)} sizes. Each height is a multiple of the unit of space.`}
      isFlush>
      <div className="grid grow grid-cols-3 max-narrow:grid-cols-1">
        {buttonSizes.map((size, index) => (
          <article
            key={size.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex h-12 items-end">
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
            <p className="mt-4 text-small text-muted-ink">{size.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};
