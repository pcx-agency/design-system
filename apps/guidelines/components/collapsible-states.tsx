import {
  Collapsible,
  CollapsibleContent,
} from "@pcx.agency/design-system/components/collapsible";

import {
  collapsibleStates,
  detailsTriggerWords,
  factsBrief,
} from "./collapsible-data";
import { CollapsibleTriggerButton } from "./collapsible-trigger-button";
import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Facts } from "./screen";
import { Section } from "./section";

// The states of the collapsible: closed, open, the focus of its trigger, and disabled. Each
// row is a real collapsible with a Button for its trigger, so the closed and the open row can
// be pressed. The focus row only pictures the focus, so the row takes it out of the page. The
// trigger fills its column, and the facts of the panel start and end in line with its words
// and its chevron.
export const CollapsibleStates = function CollapsibleStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What the collapsible shows as a person uses it. The part draws nothing of its own: its trigger shows the focus and the disabled look.">
      <ul className="dash-between">
        {collapsibleStates.map((state) => (
          <Row
            key={state.key}
            width="field"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key === "focus"}>
            <Collapsible
              defaultOpen={state.key === "open"}
              disabled={state.key === "disabled"}
              className="w-full">
              <CollapsibleTriggerButton
                isDisabled={state.key === "disabled"}
                className={`w-full justify-between ${state.key === "focus" ? focusHeld : ""}`}>
                {detailsTriggerWords}
              </CollapsibleTriggerButton>
              <CollapsibleContent>
                <div className="pt-5 pr-4.25 pl-5.25">
                  <Facts items={factsBrief} isCompact />
                </div>
              </CollapsibleContent>
            </Collapsible>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
