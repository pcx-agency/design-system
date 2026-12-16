import { NativeSelect } from "@pcx.agency/design-system/components/native-select";
import { nativeSelectMeasures as measures } from "@pcx.agency/design-system/measures/native-select";
import { Fragment } from "react";

import { NativeTypeChoices } from "./native-select-choices";
import { typeValue } from "./native-select-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "List", detail: "Browser" },
  { term: "Scripts", detail: "None" },
];

export const NativeSelectOpening = function NativeSelectOpening() {
  return (
    <Opening
      title="Native select"
      lead={
        <Fragment>
          <Highlight>The browser’s own select</Highlight>, in the look of a
          field. The browser draws and runs the list, so it works on a phone and
          before any script has loaded.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A project type, chosen">
          <div className="w-64 max-w-full">
            <NativeSelect
              aria-label={projectStory.type.label}
              defaultValue={typeValue}>
              <NativeTypeChoices />
            </NativeSelect>
          </div>
        </PartFigure>
      }
    />
  );
};
