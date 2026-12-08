"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pcx-agency/design-system/components/sheet";
import { useState } from "react";

import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";
import { sheetFigureWords, sheetSides } from "./sheet-data";
import { SheetDetails } from "./sheet-details";

// The same sheet of project details, opened at each of the four sides. The side opened last is
// read out beside the list.
export const SheetSides = function SheetSides() {
  const [side, setSide] = useState<string>(readoutWords.none);

  return (
    <Section
      id="sides"
      title="Sides"
      text="The same sheet of project details at each edge of the window. Open one, then close it with Escape, a press on the scrim or a button in it."
      head={
        <Readout label={readoutWords.side} className="mt-7">
          {side}
        </Readout>
      }>
      <ul className="dash-between">
        {sheetSides.map((entry) => (
          <Row
            key={entry.key}
            width="large"
            description={entry.description}
            code={entry.code}>
            <Sheet
              onOpenChange={(isOpen) => {
                if (isOpen) {
                  setSide(entry.name);
                }
              }}>
              <SheetTrigger
                render={
                  <Button variant="outline" color="ink" className="w-full" />
                }>
                {entry.name}
              </SheetTrigger>
              <SheetContent side={entry.key}>
                <SheetHeader>
                  <SheetTitle>{sheetFigureWords.title}</SheetTitle>
                  <SheetDescription>
                    {sheetFigureWords.description}
                  </SheetDescription>
                </SheetHeader>
                <SheetDetails />
                <SheetFooter>
                  <SheetClose render={<Button variant="ghost" color="ink" />}>
                    {sheetFigureWords.close}
                  </SheetClose>
                  <SheetClose render={<Button />}>
                    {sheetFigureWords.edit}
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
