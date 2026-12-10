"use client";

import { innerRows, menuInners } from "./menu-data";
import { MenuShown } from "./menu-shown";
import { Row } from "./row";
import { Section } from "./section";
import { narrowPanels, ShareRows } from "./share-inner-menu";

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
              <MenuShown trigger="Page" box={box} panel={narrowPanels}>
                {(container) => (
                  <ShareRows
                    first={innerRows.first}
                    last={innerRows.last}
                    isOpen={isOpen}
                    container={container}
                  />
                )}
              </MenuShown>
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
