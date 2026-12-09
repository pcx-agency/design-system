"use client";

import {
  Card,
  ContentForCard,
  GroupForCard,
  HeaderForCard,
  TitleForCard,
} from "@pcx-agency/design-system/components/card";

import {
  groupVariantsForCard,
  numbersForCard,
  projectsForCard,
} from "./card-data";
import { ProjectLink } from "./card-linked";
import { Row } from "./row";
import { Section } from "./section";

// Four numbers of the project, one to a card: the label as the title, the number in big,
// thick type, and a line on what it counts.
const NumbersForCard = function NumbersForCard() {
  return (
    <GroupForCard columns={4} className="w-full">
      {numbersForCard.map((number) => (
        <Card key={number.label}>
          <HeaderForCard>
            <TitleForCard className="text-small font-semi-bold text-muted-ink">
              {number.label}
            </TitleForCard>
          </HeaderForCard>
          <ContentForCard className="grid gap-2">
            <p className="text-title numeral text-ink">{number.value}</p>
            <p className="text-small text-pretty text-muted-ink">
              {number.words}
            </p>
          </ContentForCard>
        </Card>
      ))}
    </GroupForCard>
  );
};

// Two real uses of a group, one row each: the four projects of the team as linked cards in two
// columns, and four numbers of the project in four. The group draws one frame, and one hairline
// stands between two neighbors.
export const GroupsForCard = function GroupsForCard() {
  return (
    <Section
      id="group"
      title="Group"
      text="Several cards stand together without a row of boxes. The group draws one frame, and the cards inside it have no frame of their own.">
      <ul className="dash-between">
        {groupVariantsForCard.map((variant) => (
          <Row
            key={variant.key}
            width="full"
            name={variant.name}
            description={variant.description}
            code={variant.code}>
            {variant.key === "two" ? (
              <GroupForCard columns={2} className="w-full">
                {projectsForCard.map((project) => (
                  <ProjectLink key={project.name} project={project} />
                ))}
              </GroupForCard>
            ) : (
              <NumbersForCard />
            )}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
