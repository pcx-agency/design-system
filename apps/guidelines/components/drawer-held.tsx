"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@pcx.agency/design-system/components/drawer";
import { Fragment } from "react";

import {
  drawerFacts,
  drawerActionWords as screenWords,
  drawerShareWords as words,
} from "./drawer-data";
import { focusHeld } from "./focus-held";
import { projectStory } from "./project-story";
import { Facts, ScreenHead } from "./screen";
import { SheetWindow } from "./sheet-window";

// The screen behind the held drawer: the project of the example in use, with the button that
// opens its actions and its facts. On a phone the head of the screen wraps, and a dragged
// drawer would cut through the first fact, so there the screen shows its head only. In a window
// narrower than 480 pixels the button would move under the name, where the edge of the drawer
// would cut through it, so the head leaves it out. In a window narrower than 320 pixels, on the
// smaller phones, the quiet line takes two lines and the edge of the drawer would cut through
// the second: there the head shows the name alone. Its name is a heading at the level given.
const pageOf = function pageOf(headingLevel: 2 | 3) {
  return (
    <Fragment>
      <ScreenHead
        title={projectStory.name.value}
        headingLevel={headingLevel}
        text={<span className="@max-[20rem]:hidden">{screenWords.quiet}</span>}>
        <Button variant="outline" color="ink" className="@max-[30rem]:hidden">
          {screenWords.trigger}
        </Button>
      </ScreenHead>
      <Facts items={drawerFacts} hasLineAbove className="max-phone:hidden" />
    </Fragment>
  );
};

type PropsForDrawerHeld = {
  // The size of the window the drawer stands in, and its line where no guides draw its edge,
  // as classes.
  box: string;
  // The focus outline held on Close, as the keyboard draws it.
  isFocused?: boolean;
  // True for the picture of a drag: the drawer pulled down until its actions have left the
  // window, 72 pixels where they stand side by side and 120 on a phone, where they stack. The
  // edge of the window then cuts through empty room, never through a button. Base UI writes
  // the movement of a real drag itself, so the picture moves the drawer with the translate of
  // its own, which adds to the transform of the part.
  isDragged?: boolean;
  // The level of the heading of the screen in the window: one under the nearest heading of the
  // page above it. Third in a section, second in the figure of the opening.
  headingLevel?: 2 | 3;
};

// A drawer that shares a project, held open at the bottom of a window drawn in the page, over
// the screen of that project, for a picture: no focus taken on load, no modal behavior, at its
// true size with its handle, its name, its words and its two actions. The window draws the
// scrim, which is lighter under a dragged drawer, as it fades in a real drag. The window is
// inert, so nothing in it takes the focus, a press or a swipe.
export const DrawerHeld = function DrawerHeld({
  box,
  isFocused = false,
  isDragged = false,
  headingLevel = 3,
}: PropsForDrawerHeld) {
  return (
    <SheetWindow
      box={box}
      page={pageOf(headingLevel)}
      scrim={isDragged ? "opacity-60" : ""}>
      {(container) => (
        <Drawer open modal={false}>
          <DrawerContent
            container={container}
            initialFocus={false}
            className={
              isDragged ? "translate-y-18 max-phone:translate-y-30" : ""
            }>
            <DrawerHeader>
              <DrawerTitle>{words.title}</DrawerTitle>
              <DrawerDescription>{words.description}</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <Button
                variant="ghost"
                color="ink"
                className={isFocused ? focusHeld : ""}>
                {words.close}
              </Button>
              <Button>{words.copy}</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )}
    </SheetWindow>
  );
};
