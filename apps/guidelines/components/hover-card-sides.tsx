"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx-agency/design-system/components/hover-card";
import { useState } from "react";

import { wordsForHoverCard, sidesForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { stayOnPage } from "./sample-link";
import { Section } from "./section";

// The four sides, each on a link. The side of the last card opened is read out beside the rows.
// A card that has no room on its side opens on the other one.
export const SidesForHoverCard = function SidesForHoverCard() {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="sides"
      title="Sides"
      text={`The card opens on any of ${inWords(sidesForHoverCard.length).toLowerCase()} sides of its link. Rest the pointer on one to open its card.`}
      isFlush
      head={
        <Readout label={readoutWords.side} className="mt-7">
          {last}
        </Readout>
      }>
      <ul className="flex grow flex-col justify-center dash-between px-frame-padding py-14 max-tablet:py-9">
        {sidesForHoverCard.map((side) => (
          <Row
            key={side.key}
            width="large"
            description={side.description}
            code={`side="${side.key}"`}>
            <HoverCard
              onOpenChange={(isOpen) => {
                if (isOpen) {
                  setLast(side.name);
                }
              }}>
              <TriggerForHoverCard
                href={wordsForHoverCard.address}
                onClick={stayOnPage}>
                {side.name}
              </TriggerForHoverCard>
              <SampleForHoverCard side={side.key} />
            </HoverCard>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
