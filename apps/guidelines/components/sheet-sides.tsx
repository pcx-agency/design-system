"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pcx.agency/design-system/components/sheet";
import { useState } from "react";

import { CopyButton } from "./copy-button";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";
import { sheetFigureWords, sheetSides } from "./sheet-data";
import { SheetDetails } from "./sheet-details";
import { pageOf } from "./sheet-held";
import { SheetWindow } from "./sheet-window";

// The same sheet of project details, opened at each of the four sides. The side opened last is
// read out beside the list.
export const SheetSides = function SheetSides() {
  const [side, setSide] = useState<string>(readoutWords.none);

  return (
    <Section
      id="sides"
      title="Sides"
      text="The same sheet of project details at each edge of the window, each held open in a small window. Open one for real, then close it with Escape, a press on the scrim or a button in it."
      head={
        <Readout label={readoutWords.side} className="mt-7">
          {side}
        </Readout>
      }>
      <ul className="grid grid-cols-2 gap-6 max-phone:grid-cols-1">
        {sheetSides.map((entry) => (
          <li key={entry.key} className="grid content-start gap-4">
            <SheetWindow box="h-64 w-full border border-line" page={pageOf(3)}>
              {(container) => (
                <Sheet open modal={false}>
                  <SheetContent
                    side={entry.key}
                    container={container}
                    initialFocus={false}>
                    <SheetHeader>
                      <SheetTitle>{sheetFigureWords.title}</SheetTitle>
                      <SheetDescription>
                        {sheetFigureWords.description}
                      </SheetDescription>
                    </SheetHeader>
                  </SheetContent>
                </Sheet>
              )}
            </SheetWindow>
            <div>
              <h3 className="text-heading text-ink">{entry.name}</h3>
              <p className="mt-1 text-reading text-pretty text-muted-ink">
                {entry.description}
              </p>
              <div className="mt-3 flex">
                <CopyButton code={entry.code} align="start" />
              </div>
            </div>
            <Sheet
              onOpenChange={(isOpen) => {
                if (isOpen) {
                  setSide(entry.name);
                }
              }}>
              <SheetTrigger
                render={
                  <Button variant="outline" color="ink" className="w-fit" />
                }>
                Open at the {entry.name.toLowerCase()}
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
          </li>
        ))}
      </ul>
    </Section>
  );
};
