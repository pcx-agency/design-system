"use client";

import { Badge } from "@pcx.agency/design-system/components/badge";
import {
  AnchorForCard,
  Card,
  DescriptionForCard,
  FooterForCard,
  HeaderForCard,
  TitleForCard,
} from "@pcx.agency/design-system/components/card";

import { studioProject, statesForCard } from "./card-data";
import type { ProjectForCard } from "./card-data";
import { TeamForCard } from "./card-project";
import { Row } from "./row";
import { sampleAddress, stayOnPage } from "./sample-link";
import { Section } from "./section";

type PropsForProjectLink = {
  project: ProjectForCard;
  // Classes that hold the link in a state, for a picture of that state.
  className?: string;
  // The team at the end of the foot, where the card is wide enough to hold it.
  hasTeam?: boolean;
};

// A project as a card worth pressing: the type of the project, its name with the link of the
// card, a sentence on it, and a foot with the day it is due. The link stays on the page.
export const ProjectLink = function ProjectLink({
  project,
  className,
  hasTeam = false,
}: PropsForProjectLink) {
  return (
    <Card className="w-full">
      <Badge variant="soft" color="deep-tech-purple" className="self-start">
        {project.type}
      </Badge>
      <HeaderForCard>
        <TitleForCard>
          <AnchorForCard
            href={sampleAddress("/work")}
            onClick={stayOnPage}
            className={className}>
            {project.name}
          </AnchorForCard>
        </TitleForCard>
        <DescriptionForCard>{project.words}</DescriptionForCard>
      </HeaderForCard>
      <FooterForCard className="min-h-8 justify-between">
        <p className="text-small font-semi-bold text-ink">{project.due}</p>
        {hasTeam ? <TeamForCard /> : null}
      </FooterForCard>
    </Card>
  );
};

// The classes that hold the link of a card in its state, so the state shows without a pointer
// or the keyboard. The hairline of the pointer and the focus outline both stand on the unseen
// box of the link, so they are held there.
const holdsForAnchor = {
  rest: "",
  hover: "after:outline after:-outline-offset-1 after:outline-strong-line",
  focus: "after:outline-(length:--line-strong) after:outline-offset-focus",
} as const;

// A pressable card, in its states: rest, hover and focus. The first row is a live card, whose
// link stays on the page. The other two are pictures of the card in its look, so a screen
// reader and the keyboard pass them by.
export const LinksForCard = function LinksForCard() {
  return (
    <Section
      id="linked"
      title="Linked"
      text="One real link in the title makes the whole card pressable. An unseen box of the link covers the card, so a press anywhere follows it.">
      <ul className="dash-between">
        {statesForCard.map((state) => (
          <Row
            key={state.key}
            width="field-large"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== "rest"}>
            <ProjectLink
              project={studioProject}
              className={holdsForAnchor[state.key]}
              hasTeam
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
