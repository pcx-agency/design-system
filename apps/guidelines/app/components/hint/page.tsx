import type { Metadata } from "next";

import { HintIcons } from "../../../components/hint-icons";
import { HintInUse } from "../../../components/hint-in-use";
import { HintOpening } from "../../../components/hint-opening";
import { HintRules } from "../../../components/hint-rules";
import { HintSides } from "../../../components/hint-sides";
import { HintStates } from "../../../components/hint-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/hint");

const links = [
  { id: "icons", name: "Icons" },
  { id: "sides", name: "Sides" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const HintPage = function HintPage() {
  return (
    <PageFrame current="/components" links={links}>
      <HintOpening />
      <Band />
      <HintIcons />
      <HintSides />
      <HintStates />
      <HintInUse />
      <HintRules />
    </PageFrame>
  );
};

export default HintPage;
