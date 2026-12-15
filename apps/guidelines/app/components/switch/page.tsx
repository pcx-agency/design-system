import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { ColorsForSwitch } from "../../../components/switch-colors";
import { InUseForSwitch } from "../../../components/switch-in-use";
import { OpeningForSwitch } from "../../../components/switch-opening";
import { RulesForSwitch } from "../../../components/switch-rules";
import { StatesForSwitch } from "../../../components/switch-states";

export const metadata: Metadata = metadataFor("/components/switch");

const links = [
  { id: "colors", name: "Colors" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForSwitch = function PageForSwitch() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForSwitch />
      <Band />
      <ColorsForSwitch />
      <StatesForSwitch />
      <InUseForSwitch />
      <RulesForSwitch />
    </PageFrame>
  );
};

export default PageForSwitch;
