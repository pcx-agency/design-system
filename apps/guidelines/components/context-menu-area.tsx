"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ContextMenu,
  ContextMenuContent,
} from "@pcx-agency/design-system/components/context-menu";
import { MenuItem } from "@pcx-agency/design-system/components/menu";
import { useState } from "react";

import { pageActions, pageListWords, projectPages } from "./context-menu-data";
import { PageRow } from "./context-menu-page-row";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The pages of a project, as a list in the sample tool. A right-click on a row, or a press and
// hold on a touch screen, opens the menu of that row at the point that was pressed. The words
// over the list say so, because nothing else does. The row and the action chosen last are read
// out beside it.
export const ContextMenuArea = function ContextMenuArea() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="press"
      title="Press"
      text="Any area can take the press, such as a row of a list. The menu opens at the point that was pressed, with the actions of that row."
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
      <ul className="dash-between dash-top">
        {projectPages.map((page) => (
          <li key={page.name} className="py-2">
            <ContextMenu>
              <PageRow page={page} />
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
      </ul>
    </Section>
  );
};
