"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx-agency/design-system/components/hover-card";
import { useState } from "react";

import { activityForHoverCard, peopleForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { sampleAddress, stayOnPage } from "./sample-link";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The activity of a project in the sample tool. The name of each person is a link to their
// page, with a card that previews it. All the card says also stands at that page, so a touch
// screen loses nothing. The person whose card was opened last is read out beside the list.
export const InUseForHoverCard = function InUseForHoverCard() {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The activity of a project, the newest first. The name of each person previews who they are, and their page says the same, so nothing is lost on a touch screen."
      head={
        <Readout label="Last card opened" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title="Activity"
        text={`What the team did on ${projectStory.name.value} this week, the newest first.`}>
        <span className="label">
          {inWords(activityForHoverCard.length)} updates
        </span>
      </ScreenHead>
      <ScreenList>
        {activityForHoverCard.map((entry) => {
          const person = peopleForHoverCard.find(
            (card) => card.name === entry.person,
          );
          return (
            <ScreenRow key={`${entry.person} ${entry.did}`} align="baseline">
              <p className="text-body text-muted-ink">
                <HoverCard
                  onOpenChange={(isOpen) => {
                    if (isOpen) {
                      setLast(entry.person);
                    }
                  }}>
                  <TriggerForHoverCard
                    href={sampleAddress(
                      `/people/${entry.person.toLowerCase().replaceAll(" ", "-")}`,
                    )}
                    onClick={stayOnPage}>
                    {entry.person}
                  </TriggerForHoverCard>
                  <SampleForHoverCard card={person} />
                </HoverCard>{" "}
                {entry.did}
              </p>
              <span className="shrink-0 text-small text-muted-ink">
                {entry.when}
              </span>
            </ScreenRow>
          );
        })}
      </ScreenList>
    </Section>
  );
};
