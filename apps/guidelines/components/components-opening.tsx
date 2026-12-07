import { Fragment } from "react";

import { buttonColors } from "./button-data";
import { ComponentsFigure } from "./components-figure";
import { Highlight, Opening } from "./opening";
import { countOf, parts, partsPlanned } from "./parts";

const facts = [
  { term: "Built", detail: countOf(parts.length) },
  { term: "Planned", detail: countOf(partsPlanned) },
  { term: "To build", detail: countOf(partsPlanned - parts.length) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: countOf(buttonColors.length) },
];

export const ComponentsOpening = function ComponentsOpening() {
  return (
    <Opening
      title="Components"
      lead={
        <Fragment>
          {countOf(parts.length)} of {countOf(partsPlanned)} parts are built.
          Each one starts from ShadCN, and takes its colors, its type and its
          corners from <Highlight>the tokens</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        // The figure draws its own caption: the code of the color it shows.
        <figure className="col-start-2 flex flex-col items-center justify-center border-t border-l border-line max-tablet:border-l-0">
          <ComponentsFigure />
        </figure>
      }
    />
  );
};
