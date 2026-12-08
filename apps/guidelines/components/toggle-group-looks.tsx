import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { bordersBetween, cell } from "./three-cells";
import { toggleGroupLooks, toggleGroupSizes } from "./toggle-group-data";

// Both looks in the three sizes, one cell for each look, side by side as the cells of the choice
// below. Each cell is built the same way and takes its rows from the list, so its name, its
// code, its words and its three groups stand on the lines of the cell beside it, however many
// lines the words of one cell take, and the groups of one size share a middle line. The groups
// are real, so they answer the pointer and the keyboard.
export const ToggleGroupLooks = function ToggleGroupLooks() {
  return (
    <Section
      id="looks"
      title="Looks"
      text={`${inWords(toggleGroupLooks.length)} looks, each in ${inWords(toggleGroupSizes.length).toLowerCase()} sizes. The height of a group is the height of a button.`}
      isFlush>
      <ul
        className="grid grow grid-cols-2 grid-rows-[auto_auto_auto_1fr] max-narrow:grid-cols-1 max-narrow:grid-rows-none"
        aria-label="Looks">
        {toggleGroupLooks.map((look, index) => (
          <li
            key={look.key}
            className={`${cell} row-span-4 grid grid-rows-subgrid ${bordersBetween[index] ?? ""}`}>
            <h3 className="text-heading text-ink">{look.name}</h3>
            <div className="mt-1 flex">
              <CopyButton code={`variant="${look.key}"`} align="start" />
            </div>
            <p className="mt-4 text-body text-pretty text-muted-ink">
              {look.description}
            </p>
            <div className="mt-8 grid gap-y-6">
              {toggleGroupSizes.map((size) => (
                <div key={size.key} className="grid justify-items-start gap-2">
                  <p className="text-small text-muted-ink tabular-nums">
                    {size.name}, {size.height}px
                  </p>
                  <ToggleGroup
                    variant={look.key}
                    size={size.key}
                    defaultValue={["week"]}
                    aria-label={`${look.name}, ${size.name}`}>
                    <ToggleGroupItem value="day">Day</ToggleGroupItem>
                    <ToggleGroupItem value="week">Week</ToggleGroupItem>
                    <ToggleGroupItem value="month">Month</ToggleGroupItem>
                  </ToggleGroup>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
