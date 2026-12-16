import {
  Bar,
  BarChart,
  ChartContainer,
  ChartHint,
} from "@pcx.agency/design-system/components/chart";

import { chartWeeks, hoursWords } from "./chart-data";
import { ColorRowsForPart } from "./color-rows-for-part";

const flat = { top: 0, right: 0, bottom: 0, left: 0 };

// Every color of the chart, one row for each: the bars of the eight weeks in that color.
export const ChartColors = function ChartColors() {
  return (
    <ColorRowsForPart text="A series draws with the ink of its color, which stands out from the ground in both themes.">
      {(color) => (
        <div className={`min-w-0 ${color.onField ?? ""}`}>
          <ChartContainer
            config={{ hours: { label: "Hours", color: color.key } }}
            label={`${hoursWords.label}, in ${color.name}`}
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
