"use client";

import Link from "next/link";
import { Fragment } from "react";

import { inlineLink } from "./inline-link";
import { menuExamples } from "./menu-bar-data";
import { editMenu, fileMenu, helpMenu } from "./menu-bar-rows";
import { MenuBarShown } from "./menu-bar-shown";
import { Row } from "./row";
import { Section } from "./section";

// The bar and its three menus, each row holding one of them open under its trigger, as the
// Menu page shows its panels. Every row shows the same bar with another menu open, at one
// place. Each trigger opens its menu for real.
export const MenuBarMenus = function MenuBarMenus() {
  const menus = [fileMenu(), editMenu(), helpMenu()];

  return (
    <Section
      id="menus"
      title="Menus"
      text={
        <Fragment>
          Each word of the bar opens a{" "}
          <Link href="/components/menu" className={inlineLink}>
            Menu
          </Link>
          , with its rows, keys, groups, checks, dots and inner menus. Press a
          word to open its menu.
        </Fragment>
      }>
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
