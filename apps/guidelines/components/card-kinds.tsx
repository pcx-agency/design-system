"use client";

import { AspectRatio } from "@pcx.agency/design-system/components/aspect-ratio";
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
import { Field } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";
import { Progress } from "@pcx.agency/design-system/components/progress";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx.agency/design-system/components/select";
import { useState } from "react";
import type { ReactNode } from "react";

import { PersonAvatar } from "./avatar-person";
import {
  formCard,
  kindsForCard,
  numberCard,
  pagesOf,
  pictureCard,
  projectCard,
  team,
  teamCard,
} from "./card-data";
import type { SampleForCard } from "./card-data";
import { Cover } from "./cover";
import { Row } from "./row";
import { Section } from "./section";
import { TypeChoices } from "./select-choices";
import { typeItems } from "./select-data";

const { progress } = projectCard;

// The plain card holds a number: the pages that are ready, in big, thick type, with the line
// that shows how far they have come and a sentence on what it means.
const NumberCard = function NumberCard() {
  return (
    <Card className="w-full">
      <HeaderForCard>
        <TitleForCard>{numberCard.title}</TitleForCard>
      </HeaderForCard>
      <ContentForCard className="grid gap-3">
        <p className="flex items-baseline gap-2">
          <span className="text-title numeral text-ink">{progress.done}</span>
          <span className="text-body text-muted-ink">
            of {progress.total} pages
          </span>
        </p>
        <Progress
          value={progress.done}
          max={progress.total}
          aria-label={numberCard.title}
          getAriaValueText={(_formatted, current) =>
            `${pagesOf(current ?? 0, progress.total)} pages`
          }
        />
      </ContentForCard>
      <p className="text-small text-pretty text-muted-ink">
        {numberCard.words}
      </p>
    </Card>
  );
};

// The card with an action holds a list: the three people of the project, one to a row, parted
// by dashed lines. The action at the end of the header invites one more.
const TeamCard = function TeamCard() {
  return (
    <Card className="w-full">
      <HeaderForCard>
        <TitleForCard>{teamCard.title}</TitleForCard>
        <ActionForCard>
          <Button variant="ghost" color="ink" size="small">
            {teamCard.action}
          </Button>
        </ActionForCard>
        <DescriptionForCard>{teamCard.words}</DescriptionForCard>
      </HeaderForCard>
      <ContentForCard>
        <ul className="dash-between">
          {team.people.map((person) => (
            <li
              key={person.name}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <PersonAvatar person={person} size="small" isNamed={false} />
              <p className="min-w-0 flex-1 truncate text-small font-semi-bold text-ink">
                {person.name}
              </p>
              <p className="shrink-0 text-small text-muted-ink">
                {person.role}
              </p>
            </li>
          ))}
        </ul>
      </ContentForCard>
    </Card>
  );
};

// The card with a footer holds a form: the name and the type of a new project, with the main
// action last in the footer and Cancel before it. Cancel empties both fields, and the form
// stays on the page.
const FormCard = function FormCard() {
  const [name, setName] = useState("");
  const [type, setType] = useState<string | null>(null);
  return (
    <Card className="w-full">
      <form
        className="contents"
        aria-labelledby="card-new-project"
        onSubmit={(event) => event.preventDefault()}>
        <HeaderForCard>
          <TitleForCard id="card-new-project">{formCard.title}</TitleForCard>
          <DescriptionForCard>{formCard.words}</DescriptionForCard>
        </HeaderForCard>
        <ContentForCard className="grid gap-4">
          <Field label={formCard.name.label}>
            <Input
              name="name"
              autoComplete="off"
              value={name}
              onValueChange={setName}
              placeholder={formCard.name.placeholder}
            />
          </Field>
          <Field label={formCard.type.label}>
            <Select
              name="type"
              items={typeItems}
              value={type}
              onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder={formCard.type.placeholder} />
              </SelectTrigger>
              <SelectContent>
                <TypeChoices />
              </SelectContent>
            </Select>
          </Field>
        </ContentForCard>
        <FooterForCard className="pt-2">
          <Button
            type="button"
            variant="ghost"
            color="ink"
            size="small"
            onClick={() => {
              setName("");
              setType(null);
            }}>
            {formCard.cancel}
          </Button>
          <Button type="submit" size="small">
            {formCard.main}
          </Button>
        </FooterForCard>
      </form>
    </Card>
  );
};

// The card with a picture: the cover of a page of the website first, held at 16:9 and
// touching the edges of the card at the top and both sides, its width left to the card. Then
// its title, a sentence and the one action. The card clips the picture to its corners. The
// cover says nothing, so a screen reader passes it by.
const PictureCard = function PictureCard() {
  return (
    <Card className="w-full overflow-hidden">
      <AspectRatio ratio={16 / 9} className="-mx-6 -mt-6 w-auto">
        <Cover color="electric-blue" hasLine={false} aria-hidden="true" />
      </AspectRatio>
      <HeaderForCard>
        <TitleForCard>{pictureCard.title}</TitleForCard>
        <DescriptionForCard>{pictureCard.words}</DescriptionForCard>
      </HeaderForCard>
      <FooterForCard className="pt-2">
        <Button size="small">{pictureCard.action}</Button>
      </FooterForCard>
    </Card>
  );
};

const cards: Record<SampleForCard["key"], ReactNode> = {
  plain: <NumberCard />,
  action: <TeamCard />,
  footer: <FormCard />,
  picture: <PictureCard />,
};

// The kinds of a card, each a live card of its own thing in a row of its own. The name and the
// code of a row teach the anatomy, and the card shows what it is for.
export const KindsForCard = function KindsForCard() {
  return (
    <Section
      id="kinds"
      title="Kinds"
      text="A card holds one thing and what belongs to it: a number, a list, a form or a picture. It grows an action in its header, or a footer with its actions.">
      <ul className="dash-between">
        {kindsForCard.map((kind) => (
          <Row
            key={kind.key}
            width="field-large"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            {cards[kind.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
