import type { Metadata } from "next";

import { NavigationMenuBar } from "../../../components/navigation-menu-bar";
import { NavigationMenuInUse } from "../../../components/navigation-menu-in-use";
import { NavigationMenuOpening } from "../../../components/navigation-menu-opening";
import { NavigationMenuRules } from "../../../components/navigation-menu-rules";
import { NavigationMenuStates } from "../../../components/navigation-menu-states";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Navigation menu: PCX brand guidelines",
};

const links = [
  { id: "bar", name: "Bar" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const NavigationMenuPage = function NavigationMenuPage() {
  return (
    <PageFrame current="/components" links={links}>
      <NavigationMenuOpening />
      <Band />
      <NavigationMenuBar />
      <NavigationMenuStates />
      <NavigationMenuInUse />
      <NavigationMenuRules />
    </PageFrame>
  );
};

export default NavigationMenuPage;
