import type { Metadata } from "next";

import { DrawerDirections } from "../../../components/drawer-directions";
import { DrawerInUse } from "../../../components/drawer-in-use";
import { DrawerOpening } from "../../../components/drawer-opening";
import { DrawerRules } from "../../../components/drawer-rules";
import { DrawerSnapPoints } from "../../../components/drawer-snap-points";
import { DrawerStates } from "../../../components/drawer-states";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Drawer: PCX brand guidelines",
};

const links = [
  { id: "directions", name: "Directions" },
  { id: "snap-points", name: "Snap points" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const DrawerPage = function DrawerPage() {
  return (
    <PageFrame current="/components" links={links}>
      <DrawerOpening />
      <Band />
      <DrawerDirections />
      <DrawerSnapPoints />
      <DrawerStates />
      <DrawerInUse />
      <DrawerRules />
    </PageFrame>
  );
};

export default DrawerPage;
