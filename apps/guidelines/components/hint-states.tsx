import { Button } from "@pcx.agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintProvider,
  HintTrigger,
} from "@pcx.agency/design-system/components/hint";
import { IconCheck } from "@pcx.agency/design-system/components/icons";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { hintStates, hintWords } from "./hint-data";
import { StatesSection } from "./states-section";

type SpecimenProps = {
  isDisabled?: boolean;
  // The classes that hold the trigger in a state, so it shows without a pointer.
  held?: string;
};

// A hint that shows one state. A held one is a picture: its row is inert.
const Specimen = function Specimen({
  isDisabled = false,
  held = "",
}: SpecimenProps) {
  return (
    <Hint disabled={isDisabled}>
      <HintTrigger
        render={
          <Button
            variant="outline"
            color="ink"
            size="icon"
            aria-label={hintWords.label}
            className={held}
          />
        }>
        <IconCheck />
      </HintTrigger>
      <HintContent>{hintWords.label}</HintContent>
    </Hint>
  );
};

const controls: Record<string, ReactNode> = {
  rest: <Specimen />,
  open: <Specimen held="bg-(color:--button-ink)/10" />,
  focus: <Specimen held={focusHeld} />,
  disabled: <Specimen isDisabled />,
};

// The states of the trigger. The rest one is live. The others are pictures of the trigger in
// its look, so they show without a pointer: the hint itself stands open in the figure and in
// the sides above. The open look is the wash of the pointer resting on the button.
export const HintStates = function HintStates() {
  return (
    <HintProvider>
      <StatesSection
        text="What the trigger shows at rest, while its hint is open, from the keyboard and when the hint is turned off. A hint has no statuses: it only names."
        width="small"
        states={hintStates}
        live="rest">
        {(state) => controls[state.key]}
      </StatesSection>
    </HintProvider>
  );
};
