import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";
import { SideBarCollapse } from "../../../components/side-bar-collapse";
import { SideBarExample } from "../../../components/side-bar-example";
import { SideBarInUse } from "../../../components/side-bar-in-use";
import { SideBarOpening } from "../../../components/side-bar-opening";
import { SideBarPieces } from "../../../components/side-bar-pieces";
import { SideBarRules } from "../../../components/side-bar-rules";
import { SideBarStates } from "../../../components/side-bar-states";

export const metadata: Metadata = {
  title: "Side bar: PCX brand guidelines",
};

const links = [
  { id: "example", name: "Example" },
  { id: "collapse", name: "Collapse" },
  { id: "pieces", name: "Pieces" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SideBarPage = function SideBarPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SideBarOpening />
      <Band />
      <SideBarExample />
      <SideBarCollapse />
      <SideBarPieces />
      <SideBarStates />
      <SideBarInUse />
      <SideBarRules />
    </PageFrame>
  );
};

export default SideBarPage;
