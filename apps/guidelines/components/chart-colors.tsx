"use client";

import {
  Bar,
  BarChart,
  ChartContainer,
  ChartHint,
} from "@pcx.agency/design-system/components/chart";

import { chartColors, chartWeeks, hoursWords } from "./chart-data";
import { ColorRowsForPart } from "./color-rows-for-part";
import { inWords } from "./opening-facts";

const flat = { top: 0, right: 0, bottom: 0, left: 0 };

// Every color of the chart, one row for each, in the layout of every Colors section: the name,
// then the bars of the eight weeks in that color. The color that is pointed at, or that the
// keyboard is on, is read out with its code under the text of the section.
export const ChartColors = function ChartColors() {
  return (
    <ColorRowsForPart
      text={`${inWords(chartColors.length)} colors, the same as the button. A series draws with the ink of its color, which stands out from the ground in both themes.`}
      colors={chartColors}>
      {(entry, choose) => (
        <div
          className={`min-w-0 ${entry.onField ?? ""}`}
          onPointerEnter={choose}
          onFocus={choose}>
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
        </div>
      )}
    </ColorRowsForPart>
  );
};
