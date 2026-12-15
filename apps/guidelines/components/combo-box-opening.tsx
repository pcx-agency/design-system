"use client";

import { comboBoxMeasures as measures } from "@pcx.agency/design-system/measures/combo-box";

import { ComboBoxHeld } from "./combo-box-held";
import { Opening, PartFigure } from "./opening";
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
      lead="A field a person types in to find one choice in a list, or several. Its panel is the panel of the menu."
      facts={facts}
      figure={
        <PartFigure
          caption="The combo box, held open on its guides"
          size="h-[380px]"
          phoneSize="max-phone:h-[380px]">
          <div className="w-64 max-w-full">
            <ComboBoxHeld kind="open" />
          </div>
        </PartFigure>
      }
    />
  );
};
