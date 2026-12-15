"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@pcx.agency/design-system/components/sheet";
import { Fragment } from "react";

import { focusHeld } from "./focus-held";
import { Facts, ScreenHead, ScreenList } from "./screen";
import {
  sheetFactsHeld,
  sheetInUseWords as listWords,
  sheetProjects,
  sheetFigureWords as words,
} from "./sheet-data";
import { ProjectRow } from "./sheet-project-row";
import { SheetWindow } from "./sheet-window";

// The screen behind the held sheet: the list of projects of the example in use, with the
// button of each row that opens the details. The list shows whole rows only: a row the window
// has no room for moves to a column of its own beside the list, which the list clips, so the
// edge of the window never cuts through a line of words. Its name is a heading at the level
// given.
export const pageOf = function pageOf(headingLevel: 2 | 3) {
  return (
    <Fragment>
      <ScreenHead
        title={listWords.heading}
        headingLevel={headingLevel}
        text={listWords.quiet}
      />
      <ScreenList className="flex min-h-0 flex-1 flex-col flex-wrap content-start overflow-clip *:w-full">
        {sheetProjects.map((project) => (
          <ProjectRow key={project.name} project={project}>
            <Button size="small" variant="outline" color="ink">
              {listWords.trigger}
            </Button>
          </ProjectRow>
        ))}
      </ScreenList>
    </Fragment>
  );
};

type PropsForSheetHeld = {
  // The size of the window the sheet stands in, and its line where no guides draw its edge,
  // as classes.
  box: string;
  // The focus outline held on Close, the first thing a person can reach in the sheet.
  isFocused?: boolean;
  // The level of the heading of the screen in the window: one under the nearest heading of the
  // page above it. Third in a section, second in the figure of the opening.
  headingLevel?: 2 | 3;
};

// A sheet of project details held open at the right edge of a window drawn in the page, over
// the list of projects it is opened from, for a picture: no focus taken on load and no modal
// behavior. The window draws the scrim. It is the sheet at its true size,
// three quarters of the window and at most 384 pixels wide, with its name, its words, two facts
// and its two actions, which stack on a phone as they do in a real sheet.
export const SheetHeld = function SheetHeld({
  box,
  isFocused = false,
  headingLevel = 3,
}: PropsForSheetHeld) {
  return (
    <SheetWindow box={box} page={pageOf(headingLevel)}>
      {(container) => (
        <Sheet open modal={false}>
          <SheetContent container={container} initialFocus={false}>
            <SheetHeader>
              <SheetTitle>{words.title}</SheetTitle>
              <SheetDescription>{words.description}</SheetDescription>
            </SheetHeader>
            <Facts items={sheetFactsHeld} isCompact />
            <SheetFooter>
              <Button
                variant="ghost"
                color="ink"
                className={isFocused ? focusHeld : ""}>
                {words.close}
              </Button>
              <Button>{words.edit}</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )}
    </SheetWindow>
  );
};
