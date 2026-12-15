"use client";

import {
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuSeparator,
} from "@pcx.agency/design-system/components/menu";
import { Fragment } from "react";
import type { ReactNode } from "react";

import { ExampleIconPencil } from "./example-icons";
import { menuSections, pageGroups, pageIconRows } from "./menu-data";
import { MenuKeys } from "./menu-keys";
import { MenuShown } from "./menu-shown";
import { Row } from "./row";
import { Section } from "./section";
import { actionIcons } from "./story-marks";

// The icon of each row. The icons only decorate, so assistive technology skips them.
const icons: Record<(typeof pageIconRows)[number]["key"], ReactNode> = {
  edit: <ExampleIconPencil />,
  duplicate: <actionIcons.duplicate />,
  share: <actionIcons.share />,
};

// The size of each box: the trigger, 8 pixels, and a panel of two labels of 32 pixels, four
// rows of 40, a line of 10 and 10 of padding and line, or of three rows.
const boxes: Record<string, string> = {
  groups: "h-[284px] w-56",
  icons: "h-[170px] w-56",
};

// The rows of each menu.
const rows: Record<string, ReactNode> = {
  groups: pageGroups.map((group, index) => (
    <Fragment key={group.label}>
      {index === 0 ? null : <MenuSeparator />}
      <MenuGroup>
        <MenuLabel>{group.label}</MenuLabel>
        {group.rows.map((row) => (
          <MenuItem key={row}>{row}</MenuItem>
        ))}
      </MenuGroup>
    </Fragment>
  )),
  icons: pageIconRows.map((row) => (
    <MenuItem
      key={row.key}
      aria-keyshortcuts={"keysNamed" in row ? row.keysNamed : undefined}>
      {icons[row.key]}
      {row.name}
      {"keys" in row ? <MenuKeys keys={row.keys} /> : null}
    </MenuItem>
  )),
};

// Rows in groups, and rows with an icon and keys. Each menu stands open under its trigger, as
// the Context menu page shows its panels, and its trigger opens it for real.
export const MenuSections = function MenuSections() {
  return (
    <Section
      id="sections"
      title="Sections"
      text="Rows that belong together stand in a group under a label, and a row can carry an icon and its keys. Each menu is shown open, and its button opens it.">
      <ul className="dash-between">
        {menuSections.map((example) => (
          <Row
            key={example.key}
            width="panel"
            name={example.name}
            description={example.description}
            code={example.code}>
            <MenuShown trigger="Page" box={boxes[example.key] ?? ""}>
              {() => rows[example.key]}
            </MenuShown>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
