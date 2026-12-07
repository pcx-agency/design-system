import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { toggleGroupLooks, toggleGroupSizes } from "./toggle-group-data";

// Both looks in the three sizes, one row for each look. Every group stands on the same line
// of its row, so the heights can be compared. The groups are real, so they answer the
// pointer and the keyboard.
export const ToggleGroupLooks = function ToggleGroupLooks() {
  return (
    <Section
      id="looks"
      title="Looks"
      text={`${inWords(toggleGroupLooks.length)} looks in ${inWords(toggleGroupSizes.length).toLowerCase()} sizes. The height of a group is the height of a button.`}
      isFlush>
      <ul className="flex grow flex-col" aria-label="Looks">
        {toggleGroupLooks.map((look) => (
          <li
            key={look.key}
            className="border-line px-frame-padding py-10 not-first:border-t">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-heading text-ink">{look.name}</h3>
              <div className="flex">
                <CopyButton code={`variant="${look.key}"`} align="right" />
              </div>
            </div>
            <p className="mt-1 text-small text-muted-ink">{look.description}</p>
            {/* One row for each size, so nothing can run past the edge. The label column has a
                fixed width, so all six groups start on the same vertical line. */}
            <div className="mt-8 grid gap-y-5">
              {toggleGroupSizes.map((size) => (
                <div
                  key={size.key}
                  className="grid grid-cols-[--spacing(48)_minmax(0,1fr)] items-center gap-x-6 gap-y-3 max-phone:grid-cols-1">
                  <p className="text-small text-muted-ink tabular-nums">
                    {size.name}, {size.height}px
                    {look.key === "pill" ? `, items ${size.itemHeight}px` : ""}
                  </p>
                  <div className="flex justify-start">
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
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
