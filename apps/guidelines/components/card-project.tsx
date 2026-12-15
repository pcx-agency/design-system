"use client";

import { AvatarGroup } from "@pcx.agency/design-system/components/avatar";
import { Badge } from "@pcx.agency/design-system/components/badge";
import { Button } from "@pcx.agency/design-system/components/button";
import {
  ActionForCard,
  Card,
  ContentForCard,
  DescriptionForCard,
  FooterForCard,
  HeaderForCard,
  TitleForCard,
} from "@pcx.agency/design-system/components/card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";

import { PersonAvatar } from "./avatar-person";
import { pagesOf, projectCard, team } from "./card-data";

// The team of the project as a row of avatars, each named, so a screen reader hears the three.
export const TeamForCard = function TeamForCard() {
  return (
    <AvatarGroup label={team.label}>
      {team.people.map((person) => (
        <PersonAvatar key={person.name} person={person} size="small" />
      ))}
    </AvatarGroup>
  );
};

// The project card of the opening, which shows what a card is for at one look: the project,
// its state at the end of the first line, a sentence on it, how many pages are ready, and a
// footer with the team at the start and the one action at the end.
export const ProjectForCard = function ProjectForCard() {
  const { progress } = projectCard;
  return (
    <Card className="w-96 max-w-full">
      <HeaderForCard>
        {/* The name of the project never breaks: on a narrow card its state moves under it. */}
        <TitleForCard level={2} className="min-w-max">
          {projectCard.title}
        </TitleForCard>
        <ActionForCard>
          <Badge variant="soft" color="electric-blue" point>
            {projectCard.state}
          </Badge>
        </ActionForCard>
        <DescriptionForCard>{projectCard.words}</DescriptionForCard>
      </HeaderForCard>
      <ContentForCard>
        <Progress
          value={progress.done}
          max={progress.total}
          getAriaValueText={(_formatted, current) =>
            `${pagesOf(current ?? 0, progress.total)} pages`
          }>
          <ProgressLabel>{progress.label}</ProgressLabel>
          <ProgressValue>
            {(_formatted, current) => pagesOf(current ?? 0, progress.total)}
          </ProgressValue>
        </Progress>
      </ContentForCard>
      <FooterForCard className="justify-between pt-2">
        <TeamForCard />
        <Button size="small">{projectCard.action}</Button>
      </FooterForCard>
    </Card>
  );
};
