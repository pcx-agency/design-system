import type { Metadata } from "next";

import { MenuChoices } from "../../../components/menu-choices";
import { MenuDeleting } from "../../../components/menu-deleting";
import { MenuDisabled } from "../../../components/menu-disabled";
import { MenuInnerMenu } from "../../../components/menu-inner-menu";
import { MenuLooks } from "../../../components/menu-looks";
import { MenuOpening } from "../../../components/menu-opening";
import { MenuRules } from "../../../components/menu-rules";
import { MenuSections } from "../../../components/menu-sections";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Menu: PCX brand guidelines",
};

const links = [
  { id: "looks", name: "Looks" },
  { id: "sections", name: "Sections" },
  { id: "choices", name: "Choices" },
  { id: "inner-menu", name: "Inner menu" },
  { id: "deleting", name: "Deleting" },
  { id: "disabled", name: "Disabled" },
  { id: "rules", name: "Rules" },
];

const MenuPage = function MenuPage() {
  return (
    <PageFrame current="/components" links={links}>
      <MenuOpening />
      <Band />
      <MenuLooks />
      <MenuSections />
      <MenuChoices />
      <MenuInnerMenu />
      <MenuDeleting />
      <MenuDisabled />
      <MenuRules />
    </PageFrame>
  );
};

export default MenuPage;
