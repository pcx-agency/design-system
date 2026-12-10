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

import { DrawerActivity } from "./drawer-activity";
import {
  drawerSides,
  drawerFigureWords as words,
  drawerReasons,
} from "./drawer-data";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// The same drawer of project activity, at each of the four sides. The side opened last and the
// way the drawer closed are read out beside the list, so each way to close it can be tried.
export const DrawerSides = function DrawerSides() {
  const [side, setSide] = useState<string>(readoutWords.none);
  const [reason, setReason] = useState<string>(readoutWords.none);

  return (
    <Section
      id="sides"
      title="Sides"
      text="The same drawer at each side of the window. Drag it toward its edge to close it, or use Escape, a press on the scrim or its close button."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: readoutWords.side, value: side },
            { label: "Closed by", value: reason },
          ]}
        />
      }>
      <ul className="dash-between">
        {drawerSides.map((entry) => (
          <Row
            key={entry.key}
            width="large"
            description={entry.description}
            code={entry.code}>
            <Drawer
              swipeDirection={entry.key}
              onOpenChange={(isOpen, details) => {
                if (isOpen) {
                  setSide(entry.name);
                } else {
                  setReason(drawerReasons[details.reason] ?? details.reason);
                }
              }}>
              <DrawerTrigger
                render={
                  <Button variant="outline" color="ink" className="w-full" />
                }>
                {entry.name}
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>{words.title}</DrawerTitle>
                  <DrawerDescription>{words.description}</DrawerDescription>
                </DrawerHeader>
                <DrawerActivity />
                <DrawerFooter>
                  <DrawerClose render={<Button variant="ghost" color="ink" />}>
                    {words.close}
                  </DrawerClose>
                  <DrawerClose render={<Button />}>{words.all}</DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
