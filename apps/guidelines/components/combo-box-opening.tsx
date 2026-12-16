"use client";

import { comboBoxMeasures as measures } from "@pcx.agency/design-system/measures/combo-box";
import { Fragment } from "react";

import { ComboBoxHeld } from "./combo-box-held";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Chip", detail: `${measures.chip.height}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

// The figure is the combo box held open on its guides: the field, and its panel of six projects
// under it with one row highlighted.
export const ComboBoxOpening = function ComboBoxOpening() {
  return (
    <Opening
      title="Combo box"
      lead={
        <Fragment>
          A field a person types in to find{" "}
          <Highlight>one choice in a list</Highlight>, or several. Its panel is
          the panel of the menu.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The combo box, open">
          <div className="w-64 max-w-full">
            <ComboBoxHeld kind="open" />
          </div>
        </PartFigure>
      }
    />
  );
};
