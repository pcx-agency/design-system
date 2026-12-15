import { devices } from "@pcx.agency/design-system/devices";
import { layout } from "@pcx.agency/design-system/layout";
import { Fragment } from "react";

import { DevicesFigure } from "./devices-figure";
import { Highlight, Opening, OpeningFigure } from "./opening";
import { inWords } from "./opening-facts";

const hairline = layout.lines.find((line) => line.key === "hairline");

const facts = [
  { term: "Devices", detail: inWords(devices.length) },
  { term: "Drawn with", detail: "Lines and points" },
  { term: "Line weight", detail: hairline?.name ?? "" },
  { term: "Dash", detail: "One rhythm" },
  { term: "Gradients", detail: "None" },
  { term: "Glows", detail: "None" },
];

// The figure is drawn with the devices of the page. Its two axes run to the edges of the
// figure, which clips them, and the caption stands in front of the one that passes it. The
// figure is as tall as the one of the Typography page, the other opening with a title on a
// row of its own.
export const DevicesOpening = function DevicesOpening() {
  return (
    <Opening
      title="Devices"
      lead={
        <Fragment>
          The lines, margins, and points that make a page read as PCX, each with
          a sample and <Highlight>its rule</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <OpeningFigure caption="Kepler's ellipse, drawn with the devices">
          <DevicesFigure />
        </OpeningFigure>
      }
    />
  );
};
