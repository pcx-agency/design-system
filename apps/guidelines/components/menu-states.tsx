"use client";

import {
  MenuItem,
  MenuSeparator,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";

import { focusHeld } from "./focus-held";
import { menuStates, reviewLast, reviewRows } from "./menu-data";
import type { MenuState } from "./menu-data";
import { MenuShown, rowPointed } from "./menu-shown";
import { StatesSection } from "./states-section";

// The size of the box of each row: the trigger alone, 32 pixels, or the trigger, 8 pixels, and a
// panel of two rows of 40 pixels, a line of nine, a third row, and 10 of padding and line. The
// Menu's measures set them, so a change to them changes these.
const boxes = {
  trigger: "h-8 w-56",
  menu: "h-[179px] w-56",
};

// The rows that show their menu held open under the trigger.
const opened: readonly MenuState["key"][] = ["open", "highlight", "row"];

// The row held under the pointer in the picture of the highlighted row.
const pointed = reviewRows[1];

// The states of the trigger and of the rows: at rest, open, from the keyboard, a row under the
// pointer, a row that can't be used and a trigger that can't be used. The rest row is a real
// menu, so press its trigger. The others are pictures, and the open ones hold the menu of a
// page under its trigger, as the figure does. A row that can't be used is half as strong and
// takes no pointer. The arrow keys still reach it, as Base UI moves them, and Enter does nothing
// on it. A trigger that can't be used never opens its menu.
export const MenuStates = function MenuStates() {
  return (
    <StatesSection
      text="What the trigger and the rows show as a person uses the menu. Press the first trigger to open its menu."
      width="panel"
      states={menuStates}
      live="rest">
      {(state) => (
        <MenuShown
          trigger="Page"
          box={opened.includes(state.key) ? boxes.menu : boxes.trigger}
          isClosed={!opened.includes(state.key)}
          isDisabled={state.key === "trigger"}
          held={state.key === "focus" ? focusHeld : ""}>
          {() => (
            <Fragment>
              {reviewRows.map((row) => (
                <MenuItem
                  key={row}
                  className={
                    state.key === "highlight" && row === pointed
                      ? rowPointed
                      : ""
                  }>
                  {row}
                </MenuItem>
              ))}
              <MenuSeparator />
              <MenuItem disabled={state.key === "row"}>{reviewLast}</MenuItem>
            </Fragment>
          )}
        </MenuShown>
      )}
    </StatesSection>
  );
};
