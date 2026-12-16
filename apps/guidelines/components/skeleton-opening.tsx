import { SkeletonGroup } from "@pcx.agency/design-system/components/skeleton";
import { skeletonMeasures } from "@pcx.agency/design-system/measures/skeleton";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { figureLines } from "./skeleton-data";
import { ProjectRow, ProjectRowWaiting } from "./skeleton-rows";

const facts = [
  { term: "Parts", detail: inWords(skeletonMeasures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Color", detail: "The ink" },
  { term: "Wash", detail: `${skeletonMeasures.wash}%` },
  { term: "Motion", detail: "Pulse" },
];

// The figure is a picture: its rows wait on one side and have arrived on the other, so a screen
// reader skips it, and the group of the waiting rows says nothing on a page that is not loading.
export const SkeletonOpening = function SkeletonOpening() {
  return (
    <Opening
      title="Skeleton"
      lead={
        <Fragment>
          A flat field in the place of something that is{" "}
          <Highlight>still on its way</Highlight>. It has the size of what it
          stands for, so nothing moves when the words arrive.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The same rows, loading and loaded">
          <div
            className="flex flex-wrap justify-center gap-x-8 gap-y-8"
            aria-hidden="true">
            <div className="grid content-start gap-4">
              <p className="label">Loading</p>
              <SkeletonGroup className="grid gap-4">
                {figureLines.map((line) => (
                  <ProjectRowWaiting key={line.key} />
                ))}
              </SkeletonGroup>
            </div>
            <div className="grid content-start gap-4">
              <p className="label">Loaded</p>
              <div className="grid gap-4">
                {figureLines.map((line) => (
                  <ProjectRow key={line.key} line={line} />
                ))}
              </div>
            </div>
          </div>
        </PartFigure>
      }
    />
  );
};
