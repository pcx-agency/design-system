"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  ContextMenu,
  ContextMenuContent,
} from "@pcx.agency/design-system/components/context-menu";
import { MenuItem } from "@pcx.agency/design-system/components/menu";
import { useState } from "react";

import { pageActions, pageListWords, projectPages } from "./context-menu-data";
import { RowMenu, PageRow } from "./context-menu-page-row";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";

type PropsForPageActions = {
  page: string;
  onChoose: (action: string) => void;
};

// The actions of one page, the same in the menu of a right-click and in the button of the row.
const PageActions = function PageActions({
  page,
  onChoose,
}: PropsForPageActions) {
  return pageActions.map((action) => (
    <MenuItem key={action} onClick={() => onChoose(`${action}: ${page}`)}>
      {action}
    </MenuItem>
  ));
};

// The pages of a project, as a list in the sample tool. A right-click on a row, or a press and
// hold on a touch screen, opens the menu of that row at the point that was pressed. The words
// over the list say so, because nothing else does. Each row also takes the focus, in the order
// of the list, with the focus outline of the area, and opens its menu from the keyboard, and the
// button at its end holds the same actions. The row and the action chosen last are read out
// beside it.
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
              <PageRow
                page={page}
                className="py-2"
                end={
                  <RowMenu name={page.name}>
                    <PageActions page={page.name} onChoose={setChosen} />
                  </RowMenu>
                }
              />
              <ContextMenuContent>
                <PageActions page={page.name} onChoose={setChosen} />
              </ContextMenuContent>
            </ContextMenu>
          </li>
        ))}
      </ScreenList>
    </Section>
  );
};
