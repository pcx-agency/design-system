import { measuresForCommand as measures } from "@pcx.agency/design-system/measures/command";
import { Fragment } from "react";

import { ShownForCommand } from "./command-shown";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, dialog, list, row } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Dialog", detail: `${dialog.width}px` },
  { term: "List", detail: `${list.height}px` },
  { term: "Row", detail: `${row.height}px` },
];

// The figure holds the command of the project, live, standing in the page: type in it, move
// the highlight with the arrow keys, and press Enter.
export const OpeningForCommand = function OpeningForCommand() {
  return (
    <Opening
      title="Command"
      lead={
        <Fragment>
          A list of actions a person{" "}
          <Highlight>searches with the keyboard</Highlight>. It filters its rows
          as a person types, keeps their order, and runs the highlighted one on
          Enter.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The actions of a project">
          <ShownForCommand list="projectMarked" />
        </PartFigure>
      }
    />
  );
};
