import { Fragment } from "react";

import { buttonColors } from "./button-data";
import { ComponentsFigure } from "./components-figure";
import { Highlight, Opening, OpeningFigure } from "./opening";
import { countOf, parts } from "./parts";

const facts = [
  { term: "Parts", detail: countOf(parts.length) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: countOf(buttonColors.length) },
  { term: "Themes", detail: "Dark and light" },
  { term: "Icons", detail: "Lucide" },
];

export const ComponentsOpening = function ComponentsOpening() {
  return (
    <Opening
      title="Components"
      lead={
        <Fragment>
          The design system holds {countOf(parts.length).toLowerCase()} parts.
          All but the Marker start from ShadCN, and every one takes its colors,
          its type and its corners from <Highlight>the tokens</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        // The figure draws its own caption: the code of the color it shows.
        <OpeningFigure isFlush>
          <ComponentsFigure />
        </OpeningFigure>
      }
    />
  );
};
