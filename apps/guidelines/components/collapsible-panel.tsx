"use client";

import { Badge } from "@pcx.agency/design-system/components/badge";
import {
  Collapsible,
  CollapsibleContent,
} from "@pcx.agency/design-system/components/collapsible";
import { collapsibleMeasures as measures } from "@pcx.agency/design-system/measures/collapsible";
import { useState } from "react";

import {
  detailsProject,
  factsHeld,
  factsShown,
  listTriggerWords,
} from "./collapsible-data";
import { CollapsibleTriggerButton } from "./collapsible-trigger-button";
import { Readout } from "./readout";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";

// The details of a project, as a screen of the project tool holds them: the name and the state
// at the head, then the facts one to a line. The first facts always stand, and the rest wait in
// the panel, in the same columns, so the list grows without a shift. The trigger is a ghost
// Button under the list, its words in line with the terms. Whether the panel is open is read
// out beside it.
export const CollapsiblePanel = function CollapsiblePanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Section
      id="panel"
      title="Panel"
      text={`A trigger that opens and closes one panel. The height of the panel moves in ${measures.motion} milliseconds, and its words stay in the HTML while it is closed.`}
      head={
        <Readout label="Panel" className="mt-7">
          {isOpen ? "Open" : "Closed"}
        </Readout>
      }>
      <ScreenHead title={detailsProject.name} text={detailsProject.about}>
        <Badge point>{detailsProject.state}</Badge>
      </ScreenHead>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <Facts items={factsShown} hasLineAbove className="pb-4" />
        <CollapsibleContent>
          <Facts items={factsHeld} hasLineAbove className="pb-4" />
        </CollapsibleContent>
        <div className="dash-top pt-4">
          <CollapsibleTriggerButton
            variant="ghost"
            size="small"
            className="-ml-3.25">
            {isOpen ? listTriggerWords.open : listTriggerWords.closed}
          </CollapsibleTriggerButton>
        </div>
      </Collapsible>
    </Section>
  );
};
