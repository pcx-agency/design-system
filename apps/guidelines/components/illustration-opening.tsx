import { Camera } from "@pcx-agency/design-system/illustration/camera";
import { Fragment } from "react";

import { illustrationFacts } from "./illustration-data";
import { Highlight, Opening } from "./opening";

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
        <figure className="col-start-2 flex flex-col items-center justify-center gap-2 overflow-hidden border-t border-l border-line px-frame-padding py-8 max-tablet:border-l-0 max-tablet:pt-7 max-tablet:pb-9">
          <Camera className="w-[min(100%,600px)]" />
          <figcaption className="label">A camera, in Digital Pink</figcaption>
        </figure>
      }
    />
  );
};
