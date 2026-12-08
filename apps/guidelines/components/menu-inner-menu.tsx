"use client";

import {
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuItem,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";

import { stayInPlace } from "./layer-held";
import { innerRows, menuInners, shareActions } from "./menu-data";
import { MenuShown } from "./menu-shown";
import { Row } from "./row";
import { Section } from "./section";

// The panels of an inner menu are narrow, so the two fit side by side in the column, and on a
// phone they are 144 pixels wide.
const narrow = "w-48 max-phone:w-36 max-phone:min-w-0";

// The size of each box: the trigger, 8 pixels, and a panel of three rows of 40 pixels and 10
// of padding and line. Both are as wide as the two panels, the inner one 4 pixels beyond the
// edge of its parent, so the closed menu starts on the line of the open one, and the room
// beside it is where its inner panel opens.
const box = "h-[170px] w-[388px] max-phone:w-[292px]";

// A row that opens a second panel at its side: closed, then with its panel open, as the
// Context menu page shows it. Each trigger opens its menu for real, and its inner menu opens
// from the row with the chevron.
export const MenuInnerMenu = function MenuInnerMenu() {
  return (
    <Section
      id="inner-menu"
      title="Inner menu"
      text="A row with a chevron opens another panel, for actions that belong together, such as the ways to share a page. Open a menu and rest the pointer on Share.">
      <ul className="dash-between">
        {menuInners.map((example) => {
          const isOpen = example.key === "open";
          return (
            <Row
              key={example.key}
              width="panel"
              name={example.name}
              description={example.description}
              code={example.code}>
              <MenuShown trigger="Page" box={box} panel={narrow}>
                {(container) => (
                  <Fragment>
                    <MenuItem>{innerRows.first}</MenuItem>
                    {/* Only the picture of the open row holds its panel open, in its box. */}
                    <MenuInner open={isOpen && container ? true : undefined}>
                      <MenuInnerTrigger>{innerRows.inner}</MenuInnerTrigger>
                      <MenuInnerContent
                        container={isOpen ? container : undefined}
                        collisionAvoidance={
                          isOpen && container ? stayInPlace : undefined
                        }
                        className={`max-h-none ${narrow}`}>
                        {shareActions.map((action) => (
                          <MenuItem key={action}>{action}</MenuItem>
                        ))}
                      </MenuInnerContent>
                    </MenuInner>
                    <MenuItem>{innerRows.last}</MenuItem>
                  </Fragment>
                )}
              </MenuShown>
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
