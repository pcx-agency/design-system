import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { ToggleGroupChoice } from "../../../components/toggle-group-choice";
import { ToggleGroupInUse } from "../../../components/toggle-group-in-use";
import { ToggleGroupLooks } from "../../../components/toggle-group-looks";
import { ToggleGroupOpening } from "../../../components/toggle-group-opening";
import { ToggleGroupRules } from "../../../components/toggle-group-rules";
import { ToggleGroupStates } from "../../../components/toggle-group-states";

export const metadata: Metadata = metadataFor("/components/toggle-group");

const links = [
  { id: "looks", name: "Looks" },
  { id: "choice", name: "Choice" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ToggleGroupPage = function ToggleGroupPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ToggleGroupOpening />
      <Band />
      <ToggleGroupLooks />
      <ToggleGroupChoice />
      <ToggleGroupStates />
      <ToggleGroupInUse />
      <ToggleGroupRules />
    </PageFrame>
  );
};

export default ToggleGroupPage;
