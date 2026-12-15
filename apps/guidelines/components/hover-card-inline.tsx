"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx.agency/design-system/components/hover-card";

import { wordsForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { ownerName } from "./project-people";
import { stayOnPage } from "./sample-link";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The card on a link in a line of text: an update of the project in the sample tool, whose
// words name the project. The link goes to the address the card previews, and a press on it
// is stopped here so the page stays where it is.
export const InlineForHoverCard = function InlineForHoverCard() {
  return (
    <Section
      id="link"
      title="Link"
      text="The trigger is a real link, drawn in the ink with a dashed line under it. Rest the pointer on it, or reach it with the keyboard.">
      <ScreenHead
        title="Weekly update"
        text={`Posted by ${ownerName} for the whole team of the project.`}>
        <span className="label">Monday</span>
      </ScreenHead>
      <p className="dash-top pt-6 text-body text-ink">
        {wordsForHoverCard.before}
        <HoverCard>
          <TriggerForHoverCard
            href={wordsForHoverCard.address}
            onClick={stayOnPage}>
            {wordsForHoverCard.name}
          </TriggerForHoverCard>
          <SampleForHoverCard />
        </HoverCard>
        {wordsForHoverCard.after}
      </p>
    </Section>
  );
};
