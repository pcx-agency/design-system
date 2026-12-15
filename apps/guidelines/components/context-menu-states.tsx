"use client";

import {
  ContextMenu,
  ContextMenuContent,
} from "@pcx.agency/design-system/components/context-menu";
import { MenuItem } from "@pcx.agency/design-system/components/menu";

import { openFromKeyboard } from "./context-menu-area";
import type { ContextMenuState } from "./context-menu-data";
import {
  contextMenuStates,
  pageActions,
  projectPages,
} from "./context-menu-data";
import { PageRow, pageRowOpen } from "./context-menu-page-row";
import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Section } from "./section";

const [page] = projectPages;

// Out of its list, a row stands on its own line, so its edge shows, and it fills its column.
const alone = "mx-0 w-full border border-line";

// The classes that hold a row in its state, so it shows without a press.
const held: Record<ContextMenuState["key"], string> = {
  rest: "",
  open: pageRowOpen,
  focus: focusHeld,
};

// The states of the area: at rest, open and from the keyboard. The rest row is a real area, so
// right-click it, or reach it with Tab and open its menu from the keyboard, as in the list of
// the Press section. The other two are pictures of the row in its look, and a picture is inert,
// so the keyboard passes them by. The menu itself stands open in the figure and the Contents.
export const ContextMenuStates = function ContextMenuStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What the area shows as a person uses it. Right-click the first row to open its menu.">
      <ul className="dash-between">
        {contextMenuStates.map((state) => (
          <Row
            key={state.key}
            width="field"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== "rest"}>
            {page === undefined ? null : (
              <ContextMenu>
                <PageRow
                  page={page}
                  tabIndex={0}
                  onKeyDown={openFromKeyboard}
                  className={`${alone} ${held[state.key]}`}
                />
                <ContextMenuContent>
                  {pageActions.map((action) => (
                    <MenuItem key={action}>{action}</MenuItem>
                  ))}
                </ContextMenuContent>
              </ContextMenu>
            )}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
