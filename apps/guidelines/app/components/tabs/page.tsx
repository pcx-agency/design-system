import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { TabsDisabled } from "../../../components/tabs-disabled";
import { TabsHorizontal } from "../../../components/tabs-horizontal";
import { TabsInUse } from "../../../components/tabs-in-use";
import { TabsLooks } from "../../../components/tabs-looks";
import { TabsOpening } from "../../../components/tabs-opening";
import { TabsRules } from "../../../components/tabs-rules";
import { TabsStates } from "../../../components/tabs-states";
import { TabsVertical } from "../../../components/tabs-vertical";

export const metadata: Metadata = metadataFor("/components/tabs");

const links = [
  { id: "looks", name: "Looks" },
  { id: "horizontal", name: "Horizontal" },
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
      <TabsHorizontal />
      <TabsVertical />
      <TabsDisabled />
      <TabsStates />
      <TabsInUse />
      <TabsRules />
    </PageFrame>
  );
};

export default TabsPage;
