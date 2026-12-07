import type { Metadata } from "next";
import { Fragment } from "react";

import { MenuChoices } from "../../../components/menu-choices";
import { MenuDisabled } from "../../../components/menu-disabled";
import { MenuInnerSection } from "../../../components/menu-inner";
import { MenuLooks } from "../../../components/menu-looks";
import { MenuOpening } from "../../../components/menu-opening";
import { MenuRules } from "../../../components/menu-rules";
import { MenuSections } from "../../../components/menu-sections";
import { PageFoot } from "../../../components/page-foot";
import { Band } from "../../../components/section";
import { TopBar } from "../../../components/top-bar";

export const metadata: Metadata = {
  title: "Menu: PCX brand guidelines",
};

const links = [
  { id: "menu", name: "Menu" },
  { id: "sections", name: "Sections" },
  { id: "choices", name: "Choices" },
  { id: "inner-menu", name: "Inner menu" },
  { id: "disabled", name: "Disabled" },
  { id: "rules", name: "Rules" },
];

const MenuPage = function MenuPage() {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current="/components" links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        <MenuOpening />
        <Band />
        <MenuLooks />
        <MenuSections />
        <MenuChoices />
        <MenuInnerSection />
        <MenuDisabled />
        <MenuRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default MenuPage;
