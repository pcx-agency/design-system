import type { ReactNode } from "react";

import { Row } from "./row";
import { Section } from "./section";

// One state of a surface: its name, what it shows and the code that sets it.
export type SurfaceState = {
  key: string;
  name: string;
  description: string;
  code: string;
};

type SurfaceStatesProps<State extends SurfaceState> = {
  text: string;
  states: readonly State[];
  // The surface held open in one state, at its true size, in a box of the page.
  children: (state: State) => ReactNode;
};

// The section of the states of a surface that covers the page: each state is the surface held
// open in a box of the page, with its words under it, on a row as wide as the block. Every row
// only pictures a state, so the row makes it inert. Closed, a surface is not in the page at
// all, which the text of the section says. The pages of the dialog, the alert dialog, the sheet
// and the drawer show their states with this.
export const SurfaceStates = function SurfaceStates<
  State extends SurfaceState,
>({ text, states, children }: SurfaceStatesProps<State>) {
  return (
    <Section id="states" title="States" text={text}>
      <ul className="dash-between">
        {states.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture>
            {children(state)}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
