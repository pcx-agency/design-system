"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@pcx-agency/design-system/components/drawer";
import { useState } from "react";

import {
  drawerActionWords as words,
  drawerActions,
  drawerFactsInUse,
} from "./drawer-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";

// The screen of a project, with a button that opens its actions in a drawer from the bottom, as
// on a phone. Each action closes the drawer, and so does Cancel in the footer, for a person who
// doesn't swipe. The last action is read out beside it.
export const DrawerInUse = function DrawerInUse() {
  const [action, setAction] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The actions of a project, as a phone shows them. Each one closes the drawer, and so does Cancel in its footer, without a swipe."
      head={
        <Readout label="Last action" className="mt-7">
          {action}
        </Readout>
      }>
      <ScreenHead title={projectStory.name.value} text={words.quiet}>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" color="ink" />}>
            {words.trigger}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{projectStory.name.value}</DrawerTitle>
              <DrawerDescription>{words.description}</DrawerDescription>
            </DrawerHeader>
            <ul className="dash-between">
              {drawerActions.map((entry) => (
                <li key={entry.name} className="py-1 first:pt-0 last:pb-0">
                  <DrawerClose
                    render={
                      <Button
                        variant="ghost"
                        color="ink"
                        className="-mx-5 w-[calc(100%+2.5rem)] justify-between gap-6"
                      />
                    }
                    onClick={() => setAction(entry.name)}>
                    <span>{entry.name}</span>
                    <span className="min-w-0 truncate text-small font-normal text-muted-ink max-phone:hidden">
                      {entry.hint}
                    </span>
                  </DrawerClose>
                </li>
              ))}
            </ul>
            <DrawerFooter>
              <DrawerClose render={<Button variant="ghost" color="ink" />}>
                {words.cancel}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </ScreenHead>
      <Facts items={drawerFactsInUse} hasLineAbove />
    </Section>
  );
};
