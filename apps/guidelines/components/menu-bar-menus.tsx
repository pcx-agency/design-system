"use client";

import { menuExamples } from "./menu-bar-data";
import { editMenu, fileMenu, helpMenu } from "./menu-bar-rows";
import { MenuBarShown } from "./menu-bar-shown";
import { Row } from "./row";
import { Section } from "./section";

// The bar and its three menus, each row holding one of them open under its trigger, as the
// Menu page shows its panels. Every row shows the same bar with another menu open, and each
// picture stands in the middle of its room. Each trigger opens its menu for real.
export const MenuBarMenus = function MenuBarMenus() {
  const menus = [fileMenu(), editMenu(), helpMenu()];

  return (
    <Section
      id="menus"
      title="Menus"
      text="Each word of the bar opens a menu of rows, with their keys at the end and a line where the rows part. Press a word to open its menu.">
      <ul className="dash-between">
        {menuExamples.map((example) => (
          <Row
            key={example.key}
            width="panel"
            name={example.name}
            description={example.description}
            code={example.code}>
            <MenuBarShown
              label="Project"
              held={example.name}
              box={example.box}
              menus={menus}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
