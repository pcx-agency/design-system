"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx-agency/design-system/components/hover-card";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { wordsForHoverCard, statesForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { Row } from "./row";
import { stayOnPage } from "./sample-link";
import { Section } from "./section";

type PropsForSpecimen = {
  // The classes that hold the link in a state, so it shows without a pointer.
  held?: string;
};

// A link that shows one state. A held one is a picture: its row is inert. A press on the link
// is stopped, so the page stays where it is.
const Specimen = function Specimen({ held = "" }: PropsForSpecimen) {
  return (
    <HoverCard>
      <TriggerForHoverCard
        href={wordsForHoverCard.address}
        className={held}
        onClick={stayOnPage}>
        {wordsForHoverCard.name}
      </TriggerForHoverCard>
      <SampleForHoverCard />
    </HoverCard>
  );
};

const controls: Record<string, ReactNode> = {
  rest: <Specimen />,
  open: <Specimen held="decoration-solid" />,
  focus: <Specimen held={focusHeld} />,
};

// The states of the link. The rest one is live. The open and focus ones are pictures of the
// link in its look, so they show without a pointer: the card itself stands in the figure and
// the examples, as a panel beside its link is never held open in a list.
export const StatesForHoverCard = function StatesForHoverCard() {
  return (
    <Section
      id="states"
      title="States"
      text="What the link shows at rest, while its card is open and from the keyboard. A hover card has no statuses: it only previews.">
      <ul className="dash-between">
        {statesForHoverCard.map((state) => (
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
