"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ContextMenu,
  ContextMenuContent,
} from "@pcx-agency/design-system/components/context-menu";
import { MenuItem } from "@pcx-agency/design-system/components/menu";
import { useState } from "react";
import type { KeyboardEvent } from "react";

import { pageActions, pageListWords, projectPages } from "./context-menu-data";
import { PageRow } from "./context-menu-page-row";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";

// Shift+F10 and the Menu key open the menu of the row in focus, as they open the menu of the
// system. Base UI opens a context menu on the event of a right-click, which not every browser
// sends for these keys: Chrome sends it for the Menu key alone. So the row stops the browser's
// own and sends that event itself, once, at the start of its name and the bottom of the row,
// where the menu then opens. Escape closes the menu and gives the focus back to the row.
export const openFromKeyboard = function openFromKeyboard(
  event: KeyboardEvent<HTMLElement>,
) {
  const isMenuKey =
    event.key === "ContextMenu" || (event.shiftKey && event.key === "F10");
  if (!isMenuKey) {
    return;
  }
  event.preventDefault();
  const row = event.currentTarget;
  const box = row.getBoundingClientRect();
  row.dispatchEvent(
    new MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: box.left + Number.parseFloat(getComputedStyle(row).paddingLeft),
      clientY: box.bottom,
    }),
  );
};

// The pages of a project, as a list in the sample tool. A right-click on a row, or a press and
// hold on a touch screen, opens the menu of that row at the point that was pressed. The words
// over the list say so, because nothing else does. Each row also takes the focus, in the order
// of the list, with the focus outline of the area, and opens its menu from the keyboard. The
// row and the action chosen last are read out beside it.
export const ContextMenuArea = function ContextMenuArea() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="press"
      title="Press"
      text="Any area can take the press, such as a row of a list. The menu opens at the point that was pressed, with the actions of that row. From the keyboard, Shift with F10 or the Menu key opens it on the row that has the focus."
      head={
        <Readout label={readoutWords.row} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ScreenHead title={pageListWords.title} text={pageListWords.line}>
        <Button
          variant="outline"
          color="ink"
          size="small"
          onClick={() => setChosen(pageListWords.action)}>
          {pageListWords.action}
        </Button>
      </ScreenHead>
      <ScreenList>
        {projectPages.map((page) => (
          <li key={page.name} className="py-2">
            <ContextMenu>
              <PageRow page={page} tabIndex={0} onKeyDown={openFromKeyboard} />
              <ContextMenuContent>
                {pageActions.map((action) => (
                  <MenuItem
                    key={action}
                    onClick={() => setChosen(`${action}: ${page.name}`)}>
                    {action}
                  </MenuItem>
                ))}
              </ContextMenuContent>
            </ContextMenu>
          </li>
        ))}
      </ScreenList>
    </Section>
  );
};
