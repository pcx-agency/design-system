import type { ReactNode } from "react";

import { Row } from "./row";
import type { RowWidth } from "./row";
import { Section } from "./section";

// One state of a part: its name, what it shows and the code that sets it.
type PartState = {
  key: string;
  name: string;
  description: string;
  code: string;
};

type StatesSectionProps<State extends PartState> = {
  text: string;
  // The width of every row, picked for the widest control of the list.
  width: RowWidth;
  states: readonly State[];
  // The key of the one row that stays live, so a person can try the part there. Every other
  // row only pictures its state, so it is inert. Left out where every row is a picture.
  live?: string;
  // The control of one row, in its state.
  children: (state: State) => ReactNode;
};

// The section of the states of a part with no statuses: one shared row for each state, with
// its code at the end. A held control shows its state without a pointer or the keyboard. The
// pages of the button, the toggle, the hover card, the pagination and the trail show their
// states with this. A part with statuses too shows both lists with `StateLists`.
export const StatesSection = function StatesSection<State extends PartState>({
  text,
  width,
  states,
  live,
  children,
}: StatesSectionProps<State>) {
  return (
    <Section id="states" title="States" text={text}>
      <ul className="dash-between">
        {states.map((state) => (
          <Row
            key={state.key}
            width={width}
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== live}>
            {children(state)}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
