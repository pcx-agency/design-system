import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { ToggleColors } from "../../../components/toggle-colors";
import { ToggleIcons } from "../../../components/toggle-icons";
import { ToggleInUse } from "../../../components/toggle-in-use";
import { ToggleOpening } from "../../../components/toggle-opening";
import { ToggleRules } from "../../../components/toggle-rules";
import { ToggleSizes } from "../../../components/toggle-sizes";
import { ToggleStates } from "../../../components/toggle-states";

export const metadata: Metadata = metadataFor("/components/toggle");

const links = [
  { id: "colors", name: "Colors" },
  { id: "sizes", name: "Sizes" },
  { id: "icons", name: "Icons" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const TogglePage = function TogglePage() {
  return (
    <PageFrame current="/components" links={links}>
      <ToggleOpening />
      <Band />
      <ToggleColors />
      <ToggleSizes />
      <ToggleIcons />
      <ToggleStates />
      <ToggleInUse />
      <ToggleRules />
    </PageFrame>
  );
};

export default TogglePage;
