import { Marker } from "@pcx.agency/design-system/components/marker";
import { markerMeasures as measures } from "@pcx.agency/design-system/measures/marker";
import { Fragment } from "react";

import { markerColorList } from "./marker-data";
import { markerFormNames } from "./marker-forms";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { storyProjects } from "./project-story";

const facts = [
  { term: "Source", detail: "PCX" },
  { term: "Element", detail: "Mark" },
  { term: "Colors", detail: inWords(markerColorList.length) },
  { term: "Forms", detail: inWords(markerFormNames.length) },
  { term: "Wash", detail: `${measures.wash} percent` },
  { term: "Line", detail: "Dashed" },
];

export const MarkerOpening = function MarkerOpening() {
  return (
    <Opening
      title="Marker"
      lead={
        <Fragment>
          A few words on a light wash of one color, inside a thin dashed line,
          the way a reader marks what matters on a page. It comes in{" "}
          {inWords(markerFormNames.length).toLowerCase()} forms and{" "}
          {inWords(markerColorList.length).toLowerCase()} colors, and grows with{" "}
          <Highlight>the type it marks</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The forms of each kind of type on their guides">
          <div className="flex flex-wrap items-center justify-center gap-6 text-heading text-ink">
            <p>
              Due{" "}
              <Marker color="electric-blue">{storyProjects.studio.due}</Marker>
            </p>
            <p className="text-title">
              <Marker color="deep-tech-purple" form="tight">
                PCX
              </Marker>
            </p>
            <p className="text-title">
              <Marker color="digital-pink" form="square">
                P
              </Marker>
            </p>
          </div>
        </PartFigure>
      }
    />
  );
};
