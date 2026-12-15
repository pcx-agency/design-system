import type { Metadata } from "next";

import { CollapsibleInUse } from "../../../components/collapsible-in-use";
import { CollapsibleList } from "../../../components/collapsible-list";
import { CollapsibleOpening } from "../../../components/collapsible-opening";
import { CollapsiblePanel } from "../../../components/collapsible-panel";
import { CollapsibleRules } from "../../../components/collapsible-rules";
import { CollapsibleStates } from "../../../components/collapsible-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/collapsible");

const links = [
  { id: "panel", name: "Panel" },
  { id: "list", name: "List" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const CollapsiblePage = function CollapsiblePage() {
  return (
    <PageFrame current="/components" links={links}>
      <CollapsibleOpening />
      <Band />
      <CollapsiblePanel />
      <CollapsibleList />
      <CollapsibleStates />
      <CollapsibleInUse />
      <CollapsibleRules />
    </PageFrame>
  );
};

export default CollapsiblePage;
