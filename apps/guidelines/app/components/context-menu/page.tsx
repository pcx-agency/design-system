import type { Metadata } from "next";

import { ContextMenuArea } from "../../../components/context-menu-area";
import { ContextMenuContents } from "../../../components/context-menu-contents";
import { ContextMenuInUse } from "../../../components/context-menu-in-use";
import { ContextMenuOpening } from "../../../components/context-menu-opening";
import { ContextMenuRules } from "../../../components/context-menu-rules";
import { ContextMenuStates } from "../../../components/context-menu-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/context-menu");

const links = [
  { id: "press", name: "Press" },
  { id: "contents", name: "Contents" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ContextMenuPage = function ContextMenuPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ContextMenuOpening />
      <Band />
      <ContextMenuArea />
      <ContextMenuContents />
      <ContextMenuStates />
      <ContextMenuInUse />
      <ContextMenuRules />
    </PageFrame>
  );
};

export default ContextMenuPage;
