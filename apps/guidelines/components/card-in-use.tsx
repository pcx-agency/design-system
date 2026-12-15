"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Card,
  ContentForCard,
  DescriptionForCard,
  FooterForCard,
  HeaderForCard,
  TitleForCard,
} from "@pcx.agency/design-system/components/card";
import { Field } from "@pcx.agency/design-system/components/field";
import { Switch } from "@pcx.agency/design-system/components/switch";
import { useState } from "react";

import { inUse, noticesForCard, noticeTurned } from "./card-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

type Values = Record<string, boolean>;

// The notifications as they were last saved.
const startValues: Values = Object.fromEntries(
  noticesForCard.map((notice) => [notice.value, notice.isOn]),
);

// The settings screen of the project in the sample tool: its head, then one card as wide as the
// column, which holds the notifications of the project. Each row has a name, a sentence and a
// switch, and the rows are parted by dashed lines. The footer undoes the changes or saves them,
// and what was done last is read out beside the screen.
export const InUseForCard = function InUseForCard() {
  const [saved, setSaved] = useState<Values>(startValues);
  const [values, setValues] = useState<Values>(startValues);
  const [last, setLast] = useState<string>(readoutWords.none);
  const { card } = inUse;

  return (
    <Section
      id="in-use"
      title="In use"
      text="The notifications of a project on one card. Each switch sets one of them, and the footer saves the changes or undoes them."
      head={
        <Readout label="Last action" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead title={inUse.title} text={inUse.text} />
      <Card>
        <form
          className="contents"
          aria-labelledby="card-notifications"
          onSubmit={(event) => {
            event.preventDefault();
            setSaved(values);
            setLast(inUse.saved);
          }}>
          <HeaderForCard>
            <TitleForCard id="card-notifications" level={4}>
              {card.title}
            </TitleForCard>
            <DescriptionForCard>{card.words}</DescriptionForCard>
          </HeaderForCard>
          <ContentForCard>
            <ul className="dash-between dash-top">
              {noticesForCard.map((notice) => (
                <li key={notice.value} className="py-4 last:pb-0">
                  <Field
                    label={notice.label}
                    description={notice.words}
                    layout="inline-end">
                    <Switch
                      name={notice.value}
                      checked={values[notice.value] ?? false}
                      onCheckedChange={(isOn) => {
                        setValues({ ...values, [notice.value]: isOn });
                        setLast(noticeTurned(notice, isOn));
                      }}
                    />
                  </Field>
                </li>
              ))}
            </ul>
          </ContentForCard>
          <FooterForCard className="pt-2">
            <Button
              type="button"
              variant="ghost"
              color="ink"
              size="small"
              onClick={() => {
                setValues(saved);
                setLast(inUse.undone);
              }}>
              {card.undo}
            </Button>
            <Button type="submit" size="small">
              {card.save}
            </Button>
          </FooterForCard>
        </form>
      </Card>
    </Section>
  );
};
