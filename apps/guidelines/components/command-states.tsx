import type { ReactNode } from "react";

import { wordsInSearch, statesForCommand } from "./command-data";
import type { StateForCommand } from "./command-data";
import { ShownForCommand } from "./command-shown";
import { StatesSection } from "./states-section";

// The command in each state. The rest one is live. The others are pictures: the search holds
// words from the start, or a row can't run, so each shows its state without a key pressed.
const controls: Record<StateForCommand["key"], ReactNode> = {
  rest: <ShownForCommand list="project" isHighlighted={false} />,
  highlight: (
    <ShownForCommand list="project" defaultValue={wordsInSearch.matched} />
  ),
  empty: (
    <ShownForCommand list="project" defaultValue={wordsInSearch.unmatched} />
  ),
  disabled: <ShownForCommand list="disabled" isHighlighted={false} />,
};

export const StatesForCommand = function StatesForCommand() {
  return (
    <StatesSection
      text="What the command shows as a person searches it. Type in the first one to filter its rows, then move with the arrow keys."
      width="panel"
      states={statesForCommand}
      live="rest">
      {(state) => controls[state.key]}
    </StatesSection>
  );
};
