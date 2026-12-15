import { Camera } from "@pcx.agency/design-system/illustration/camera";
import { Fragment } from "react";

import { illustrationFacts } from "./illustration-data";
import { Highlight, Opening, OpeningFigure } from "./opening";

// The long title takes a row of its own, as on the Typography and Iconography pages. The figure
// is one illustration, the camera, large, on the ground of the page with nothing round it. It
// takes Digital Pink, the color of the highlight in the lead, so the opening holds one color.
export const IllustrationOpening = function IllustrationOpening() {
  return (
    <Opening
      title="Illustration"
      lead={
        <Fragment>
          Drawings that open a section: one subject on one platform, in{" "}
          <Highlight>one brand color</Highlight>, drawn on an isometric grid.
        </Fragment>
      }
      facts={illustrationFacts}
      figure={
        <OpeningFigure caption="A camera, in Digital Pink">
          <Camera className="w-[min(100%,600px)]" />
        </OpeningFigure>
      }
    />
  );
};
