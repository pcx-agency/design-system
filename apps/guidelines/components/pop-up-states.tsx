import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";

import { focusHeld } from "./focus-held";
import type { PopUpState } from "./pop-up-data";
import { popUpStates, popUpWords } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";
import { Row } from "./row";
import { Section } from "./section";

// The classes that hold the trigger in a state, so it shows without a pointer: the open one is
// the wash an outline button keeps while what it opens is open.
const held: Record<PopUpState["key"], string> = {
  rest: "",
  open: "bg-(color:--button-ink)/10",
  focus: focusHeld,
  disabled: "",
};

// The states of the trigger. The rest and disabled ones are live. The open and focus ones are
// pictures of the trigger in its look, so they show without a press: the panel itself stands in
// the figure and the examples, as a panel beside its trigger is never held open in a list.
export const PopUpStates = function PopUpStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What the trigger shows at rest, while its panel is open, from the keyboard and when disabled. A pop-up has no statuses: it asks for nothing to be right.">
      <ul className="dash-between">
        {popUpStates.map((state) => (
          <Row
            key={state.key}
            width="large"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key === "open" || state.key === "focus"}>
            <PopUp>
              <PopUpTrigger
                disabled={state.key === "disabled"}
                render={
                  <Button
                    variant="outline"
                    color="ink"
                    className={`w-full ${held[state.key]}`}
                  />
                }>
                {popUpWords.trigger}
              </PopUpTrigger>
              <PopUpSample />
            </PopUp>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
