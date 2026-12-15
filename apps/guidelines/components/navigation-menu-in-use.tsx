"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { useState } from "react";

import {
  navigationMenuActivity as activity,
  navigationMenuPlainLink,
  navigationMenuWebsite,
} from "./navigation-menu-data";
import { NavigationMenuExample } from "./navigation-menu-example";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// A small screen of the sample tool for projects: its header, with the name of the tool at the
// start, the menu beside it and the person at the end, then the activity page the menu leads
// to. The plain link of that page carries the line of the current page. Below the phone width
// the menu stands under the name, the person is left out, and the page never scrolls sideways.
// A link and the action of the page stay on this page: the last one pressed is read out beside
// the screen, as in the bar above.
export const NavigationMenuInUse = function NavigationMenuInUse() {
  const [pressed, setPressed] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The header of a screen of the sample tool, with its name at the start and the menu beside it. The link of the current page carries a line in Electric Blue. On a phone the menu stands under the name."
      head={
        <Readout label="Last action" className="mt-7">
          {pressed}
        </Readout>
      }>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-line pb-4">
        <div className="flex items-center gap-x-6 max-phone:flex-col max-phone:items-start max-phone:gap-y-2">
          <p className="text-heading text-ink">{navigationMenuWebsite}</p>
          {/* Under the name, the bar gives back the room inside its first item, so the words
              of the first item start on the line of the name. */}
          <div className="max-phone:-ml-3">
            <NavigationMenuExample
              label="Sample tool"
              current={navigationMenuPlainLink.key}
              onFollow={setPressed}
            />
          </div>
        </div>
        <p className="text-small text-muted-ink max-phone:hidden">
          {activity.person}
        </p>
      </div>
      <div className="mt-8">
        <ScreenHead title={activity.title} text={activity.line}>
          <Button size="small" onClick={() => setPressed(activity.action)}>
            {activity.action}
          </Button>
        </ScreenHead>
      </div>
      <ScreenList>
        {activity.events.map((event) => (
          <ScreenRow key={event.key} align="baseline">
            <span className="text-body text-ink">{event.what}</span>
            <span className="shrink-0 text-small text-muted-ink tabular-nums">
              {event.when}
            </span>
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
