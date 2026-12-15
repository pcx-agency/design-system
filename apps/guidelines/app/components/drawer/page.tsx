import type { Metadata } from "next";

import { DrawerInUse } from "../../../components/drawer-in-use";
import { DrawerOpening } from "../../../components/drawer-opening";
import { DrawerRules } from "../../../components/drawer-rules";
import { DrawerSides } from "../../../components/drawer-sides";
import { DrawerSnapPoints } from "../../../components/drawer-snap-points";
import { DrawerStates } from "../../../components/drawer-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/drawer");

const links = [
  { id: "sides", name: "Sides" },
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
      <DrawerSides />
      <DrawerSnapPoints />
      <DrawerStates />
      <DrawerInUse />
      <DrawerRules />
    </PageFrame>
  );
};

export default DrawerPage;
