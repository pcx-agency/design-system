import {
  SideBar,
  SideBarProvider,
} from "@pcx.agency/design-system/components/side-bar";
import { sideBarMeasures as measures } from "@pcx.agency/design-system/measures/side-bar";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { sideBarLabel } from "./side-bar-data";
import { StudioNavigation } from "./side-bar-navigation";

const { parts, width, row } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Width", detail: `${width.open}px` },
  { term: "Narrowed", detail: `${width.narrowed}px` },
  { term: "Row", detail: `${row.height}px` },
];

// The figure holds the side bar of the team's tool at one look, live, alone on its guides:
// the team in its head, three projects under their label with the project of the story
// current, and the person at its foot. It can't close, so it stands on every screen, a phone's
// too. It is as tall as its rows, so the stage is taller than the stage of other figures: the
// head of 72, the body of 176 and the foot of 72, with room above and under them.
export const SideBarOpening = function SideBarOpening() {
  return (
    <Opening
      title="Side bar"
      lead={
        <Fragment>
          <Highlight>The navigation of a tool</Highlight>, at the side of the
          window. It slides away or narrows to its icons on a wide screen, and
          it is a sheet on a phone.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The team, its projects and its owner">
          <SideBarProvider className="h-82 w-auto">
            <SideBar label={sideBarLabel} collapsible="none">
              <StudioNavigation form="figure" current="studio" />
            </SideBar>
          </SideBarProvider>
        </PartFigure>
      }
    />
  );
};
