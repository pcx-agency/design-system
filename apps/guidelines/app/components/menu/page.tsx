import type { Metadata } from "next";

import { MenuChoices } from "../../../components/menu-choices";
import { MenuDeleting } from "../../../components/menu-deleting";
import { MenuInUse } from "../../../components/menu-in-use";
import { MenuInnerMenu } from "../../../components/menu-inner-menu";
import { MenuLooks } from "../../../components/menu-looks";
import { MenuOpening } from "../../../components/menu-opening";
import { MenuRules } from "../../../components/menu-rules";
import { MenuSections } from "../../../components/menu-sections";
import { MenuStates } from "../../../components/menu-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/menu");

const links = [
  { id: "looks", name: "Looks" },
  { id: "sections", name: "Sections" },
  { id: "choices", name: "Choices" },
  { id: "inner-menu", name: "Inner menu" },
  { id: "deleting", name: "Deleting" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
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
      <MenuStates />
      <MenuInUse />
      <MenuRules />
    </PageFrame>
  );
};

export default MenuPage;
