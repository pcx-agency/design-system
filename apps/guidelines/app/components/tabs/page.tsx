import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";
import { TabsDisabled } from "../../../components/tabs-disabled";
import { TabsFlat } from "../../../components/tabs-flat";
import { TabsInUse } from "../../../components/tabs-in-use";
import { TabsLooks } from "../../../components/tabs-looks";
import { TabsOpening } from "../../../components/tabs-opening";
import { TabsRules } from "../../../components/tabs-rules";
import { TabsStates } from "../../../components/tabs-states";
import { TabsVertical } from "../../../components/tabs-vertical";

export const metadata: Metadata = {
  title: "Tabs: PCX brand guidelines",
};

const links = [
  { id: "looks", name: "Looks" },
  { id: "flat", name: "Flat" },
  { id: "vertical", name: "Vertical" },
  { id: "disabled", name: "Disabled" },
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
      <TabsFlat />
      <TabsVertical />
      <TabsDisabled />
      <TabsStates />
      <TabsInUse />
      <TabsRules />
    </PageFrame>
  );
};

export default TabsPage;
