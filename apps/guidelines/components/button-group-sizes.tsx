import { Button } from "@pcx-agency/design-system/components/button";
import { ButtonGroup } from "@pcx-agency/design-system/components/button-group";

import { buttonGroupSizes } from "./button-group-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

// The group at each size, one cell for each, built as the sizes of the button are. The group
// takes no size of its own: the buttons inside it do, and they are the heights of the button.
// Every group is centered on the same line, and its name and height share the line under it,
// so the names, the heights and the codes stand on one line across the cells.
export const ButtonGroupSizes = function ButtonGroupSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(buttonGroupSizes.length)} sizes, the same as the button. The size is set on each button.`}
      isFlush>
      <div className={`grow ${threeCells}`}>
        {buttonGroupSizes.map((size, index) => (
          <article
            key={size.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex h-12 items-center">
              <ButtonGroup
                aria-label={`Project actions, ${size.name.toLowerCase()}`}>
                <Button variant="outline" size={size.key}>
                  Preview
                </Button>
                <Button variant="outline" size={size.key}>
                  Share
                </Button>
              </ButtonGroup>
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
