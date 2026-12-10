"use client";

import { innerExamples, innerRows } from "./menu-bar-data";
import { editMenu } from "./menu-bar-rows";
import { MenuBarShown } from "./menu-bar-shown";
import type { BarMenu } from "./menu-bar-shown";
import { Row } from "./row";
import { Section } from "./section";
import { narrowPanels, ShareRows } from "./share-inner-menu";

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
              panel: narrowPanels,
              rows: (container) => (
                <ShareRows
                  first={innerRows.first}
                  last={innerRows.last}
                  isOpen={isOpen}
                  container={container}
                />
              ),
            },
            { ...editMenu(), panel: narrowPanels },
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
