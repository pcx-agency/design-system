"use client";

import {
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuItem,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";

import { stayInPlace } from "./layer-held";
import { innerExamples, innerRows, shareActions } from "./menu-bar-data";
import { editMenu } from "./menu-bar-rows";
import { MenuBarShown } from "./menu-bar-shown";
import type { BarMenu } from "./menu-bar-shown";
import { Row } from "./row";
import { Section } from "./section";

// The panels of an inner menu are narrow, so the two fit side by side in the column, and on a
// phone they are 144 pixels wide.
const narrow = "w-48 max-phone:w-36 max-phone:min-w-0";

// A row that opens a second panel at its side: closed, then with its panel open. Each trigger
// of the bar opens its menu for real, and the inner menu opens from the row with the chevron.
export const MenuBarInnerMenu = function MenuBarInnerMenu() {
  return (
    <Section
      id="inner-menu"
      title="Inner menu"
      text="A row with a chevron opens another panel, for actions that belong together, such as the ways to share a project. Open the File menu and rest the pointer on Share.">
      <ul className="dash-between">
        {innerExamples.map((example) => {
          const isOpen = example.key === "open";
          const menus: readonly BarMenu[] = [
            {
              name: "File",
              panel: narrow,
              rows: (container) => (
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
              ),
            },
            { ...editMenu(), panel: narrow },
          ];
          return (
            <Row
              key={example.key}
              width="panel"
              name={example.name}
              description={example.description}
              code={example.code}>
              <MenuBarShown
                label="Project"
                held="File"
                box={example.box}
                menus={menus}
              />
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
