import type { Metadata } from "next";

import { MenuBarInUse } from "../../../components/menu-bar-in-use";
import { MenuBarMenus } from "../../../components/menu-bar-menus";
import { MenuBarOpening } from "../../../components/menu-bar-opening";
import { MenuBarRules } from "../../../components/menu-bar-rules";
import { MenuBarStates } from "../../../components/menu-bar-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/menu-bar");

const links = [
  { id: "menus", name: "Menus" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const MenuBarPage = function MenuBarPage() {
  return (
    <PageFrame current="/components" links={links}>
      <MenuBarOpening />
      <Band />
      <MenuBarMenus />
      <MenuBarStates />
      <MenuBarInUse />
      <MenuBarRules />
    </PageFrame>
  );
};

export default MenuBarPage;
