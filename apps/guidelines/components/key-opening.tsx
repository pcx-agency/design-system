import { Key, KeyGroup } from "@pcx.agency/design-system/components/key";
import { keyMeasures as measures } from "@pcx.agency/design-system/measures/key";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Room", detail: `${measures.padding}px` },
  { term: "Gap", detail: `${measures.gap}px` },
];

// The figure holds four keys of the keyboard, live, in the middle of its guides: a shortcut of
// two keys in a group, a word and a letter.
export const KeyOpening = function KeyOpening() {
  return (
    <Opening
      title="Key"
      lead={
        <Fragment>
          <Highlight>A key of the keyboard</Highlight>, drawn as a real kbd
          element. It shows a shortcut in the flow of a sentence, in a hint or
          at the end of a row of a menu.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A shortcut and two keys">
          <div className="flex items-center gap-6">
            <KeyGroup>
              <Key sign="command" />
              <Key>K</Key>
            </KeyGroup>
            <Key>Enter</Key>
            <Key>S</Key>
          </div>
        </PartFigure>
      }
    />
  );
};
