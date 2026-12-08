"use client";

import {
  AnchorForTrail,
  Trail,
  ItemForTrail,
  ListForTrail,
  PageForTrail,
} from "@pcx-agency/design-system/components/trail";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { sampleAddress, stayOnPage } from "./sample-link";
import { Section } from "./section";
import { statesForTrail } from "./trail-data";

// A step, on its own, inside the pieces of a trail, so it takes the type of the trail from the
// part and not from a copy of it.
const Step = function Step({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Trail label={label}>
      <ListForTrail>
        <ItemForTrail>{children}</ItemForTrail>
      </ListForTrail>
    </Trail>
  );
};

const address = sampleAddress("/projects");

const controls: Record<string, ReactNode> = {
  rest: (
    <Step label="Rest">
      <AnchorForTrail href={address} onClick={stayOnPage}>
        Projects
      </AnchorForTrail>
    </Step>
  ),
  // The ink under the pointer, held on, so the row shows it without a pointer.
  hover: (
    <Step label="Hover">
      <AnchorForTrail href={address} className="text-ink">
        Projects
      </AnchorForTrail>
    </Step>
  ),
  focus: (
    <Step label="Focus">
      <AnchorForTrail href={address} className={focusHeld}>
        Projects
      </AnchorForTrail>
    </Step>
  ),
  current: (
    <Step label="Current page">
      <PageForTrail>Studio website</PageForTrail>
    </Step>
  ),
};

// What a step shows at rest, under the pointer, from the keyboard, and as the current page. The
// rest row is live, and the others are pictures held in their state, so they show without a
// pointer or the keyboard.
export const StatesForTrail = function StatesForTrail() {
  return (
    <Section
      id="states"
      title="States"
      text="What a step shows at rest, under the pointer, from the keyboard, and as the current page.">
      <ul className="dash-between">
        {statesForTrail.map((state) => (
          <Row
            key={state.key}
            width="large"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== "rest"}>
            {controls[state.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
