"use client";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@pcx.agency/design-system/components/alert";
import { Badge } from "@pcx.agency/design-system/components/badge";
import { Button } from "@pcx.agency/design-system/components/button";
import { useState } from "react";

import { alertPages, alertScreen, statusButtonColors } from "./alert-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The pages of the sample website in the tool, with the warning above the list it speaks about:
// two pages have no description yet. The warning holds the action that opens both, each row has
// an action of its own, and the action chosen last is read out beside the screen.
export const AlertInUse = function AlertInUse() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The pages of a website before it goes live. The warning stands above the list it speaks about, and its action opens what is missing."
      head={
        <Readout label={alertScreen.label} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ScreenHead title={alertScreen.title} text={alertScreen.text}>
        <Button size="small" onClick={() => setChosen(alertScreen.held)}>
          {alertScreen.action}
        </Button>
      </ScreenHead>
      <Alert status="warning" className="mb-6">
        <AlertTitle level={4}>{alertScreen.alert.title}</AlertTitle>
        <AlertDescription>{alertScreen.alert.text}</AlertDescription>
        <AlertAction>
          <Button
            color={statusButtonColors.warning}
            size="small"
            onClick={() => setChosen(alertScreen.written)}>
            {alertScreen.write}
          </Button>
        </AlertAction>
      </Alert>
      <ScreenList>
        {alertPages.map((page) => (
          <ScreenRow key={page.name}>
            <div className="min-w-0">
              <p className="text-body font-semi-bold text-ink">{page.name}</p>
              <p className="text-small text-muted-ink">{page.path}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              <Badge
                color={page.isDescribed ? "ink" : "innovation-yellow"}
                variant={page.isDescribed ? "outline" : "soft"}>
                {page.isDescribed ? alertScreen.ready : alertScreen.missing}
              </Badge>
              <Button
                variant="ghost"
                color="ink"
                size="small"
                aria-label={`${alertScreen.edit} ${page.name}`}
                onClick={() => setChosen(`Opened the ${page.name} page`)}>
                {alertScreen.edit}
              </Button>
            </div>
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
