import {
  Collapsible,
  CollapsibleContent,
} from "@pcx.agency/design-system/components/collapsible";
import { collapsibleMeasures as measures } from "@pcx.agency/design-system/measures/collapsible";
import { Fragment } from "react";

import { detailsTriggerWords, factsBrief } from "./collapsible-data";
import { CollapsibleTriggerButton } from "./collapsible-trigger-button";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { Facts } from "./screen";

const { parts, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Look", detail: "None" },
  { term: "Moves", detail: "Height" },
  { term: "Motion", detail: `${motion}ms` },
];

export const CollapsibleOpening = function CollapsibleOpening() {
  return (
    <Opening
      title="Collapsible"
      lead={
        <Fragment>
          A panel that <Highlight>opens and closes</Highlight>. It has no look
          of its own: it moves the height of its words, and its trigger can be
          any element, such as a Button.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The collapsible, open">
          <Collapsible defaultOpen className="w-80 max-w-full">
            <CollapsibleTriggerButton className="w-full justify-between">
              {detailsTriggerWords}
            </CollapsibleTriggerButton>
            <CollapsibleContent>
              <div className="pt-5 pr-4.25 pl-5.25">
                <Facts items={factsBrief} isCompact />
              </div>
            </CollapsibleContent>
          </Collapsible>
        </PartFigure>
      }
    />
  );
};
