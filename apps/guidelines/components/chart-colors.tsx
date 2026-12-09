import {
  Bar,
  BarChart,
  ChartContainer,
  ChartHint,
} from "@pcx-agency/design-system/components/chart";

import { chartColors, chartWeeks, hoursWords } from "./chart-data";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";
import { Section } from "./section";

// An ink that stays the same in every theme stands on its own field, so its name and its code
// take the ink that reads on that field, in both themes. The code is a button of the ink
// role, so the role is set again for it.
const onField: Partial<Record<PartColor["key"], string>> = {
  "dark-ink": "text-dark-ink [--role-ink:var(--role-dark-ink)]",
  "light-ink": "text-light-ink [--role-ink:var(--role-light-ink)]",
};

const flat = { top: 0, right: 0, bottom: 0, left: 0 };

// Every color of the chart, one row for each, in three columns: the name, the bars of the eight
// weeks in that color, and the code. The name and the code keep fixed widths, so all seven
// charts are as wide as each other, and start and end on one line, as the colors of the
// Slider do.
export const ChartColors = function ChartColors() {
  return (
    <Section
      id="colors"
      title="Colors"
      text={`${inWords(chartColors.length)} colors, the same as the button. A series draws with the ink of its color, which stands out from the ground in both themes.`}
      isFlush>
      <ul className="flex grow flex-col" aria-label="Colors">
        {chartColors.map((entry) => (
          <li
            key={entry.key}
            className={`grid grow grid-cols-[88px_minmax(0,1fr)_14rem] items-center gap-x-8 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:py-5 ${entry.field ?? ""}`}>
            <p
              className={`text-small font-semi-bold ${onField[entry.key] ?? "text-ink"}`}>
              {entry.name}
            </p>
            <ChartContainer
              config={{ hours: { label: "Hours", color: entry.key } }}
              label={`${hoursWords.label}, in ${entry.nameInFull}`}
              className="aspect-auto h-20"
              firstSize={{ width: 512, height: 80 }}>
              <BarChart data={[...chartWeeks]} margin={flat}>
                <ChartHint />
                <Bar dataKey="hours" />
              </BarChart>
            </ChartContainer>
            <div
              className={`flex justify-end max-narrow:-ml-2 max-narrow:justify-start ${onField[entry.key] ?? ""}`}>
              <CopyButton code={`color: "${entry.key}"`} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
