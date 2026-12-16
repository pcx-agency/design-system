import { chartMeasures } from "@pcx.agency/design-system/measures/chart";
import { Fragment } from "react";

import { HoursChart } from "./chart-hours";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, line, point, ratio } = chartMeasures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Package", detail: "Recharts" },
  { term: "Line", detail: `${line}px` },
  { term: "Point", detail: `${point}px` },
  { term: "Ratio", detail: `${ratio.width}:${ratio.height}` },
];

// The figure holds a chart of bars at the size of the stage, so it stands whole on its guides.
// On a phone the stage is shorter, and so is the chart.
export const ChartOpening = function ChartOpening() {
  return (
    <Opening
      title="Chart"
      lead={
        <Fragment>
          Numbers drawn as bars, lines or areas, so a person sees{" "}
          <Highlight>how they change</Highlight>. Each series takes one of the
          seven colors, and the keyboard walks the points.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="Hours logged each week, as bars">
          <HoursChart
            kind="bars"
            className="aspect-auto h-50 w-112 max-w-full max-phone:h-44"
            firstSize={{ width: 448, height: 200 }}
          />
        </PartFigure>
      }
    />
  );
};
