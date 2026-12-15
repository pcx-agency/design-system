import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { TabsDirections } from "../../../components/tabs-directions";
import { TabsInUse } from "../../../components/tabs-in-use";
import { TabsLooks } from "../../../components/tabs-looks";
import { TabsOpening } from "../../../components/tabs-opening";
import { TabsRules } from "../../../components/tabs-rules";
import { TabsStates } from "../../../components/tabs-states";

export const metadata: Metadata = metadataFor("/components/tabs");

const links = [
  { id: "looks", name: "Looks" },
  { id: "directions", name: "Directions" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const TabsPage = function TabsPage() {
  return (
    <PageFrame current="/components" links={links}>
      <TabsOpening />
      <Band />
      <TabsLooks />
      <TabsDirections />
      <TabsStates />
      <TabsInUse />
      <TabsRules />
    </PageFrame>
  );
};

export default TabsPage;
