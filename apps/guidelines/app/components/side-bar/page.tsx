import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SideBarCollapse } from "../../../components/side-bar-collapse";
import { SideBarInUse } from "../../../components/side-bar-in-use";
import { SideBarOpening } from "../../../components/side-bar-opening";
import { SideBarParts } from "../../../components/side-bar-parts";
import { SideBarRules } from "../../../components/side-bar-rules";
import { SideBarStates } from "../../../components/side-bar-states";
import { SideBarTool } from "../../../components/side-bar-tool";

export const metadata: Metadata = metadataFor("/components/side-bar");

const links = [
  { id: "the-tool", name: "The tool" },
  { id: "collapse", name: "Collapse" },
  { id: "parts", name: "Parts" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SideBarPage = function SideBarPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SideBarOpening />
      <Band />
      <SideBarTool />
      <SideBarCollapse />
      <SideBarParts />
      <SideBarStates />
      <SideBarInUse />
      <SideBarRules />
    </PageFrame>
  );
};

export default SideBarPage;
