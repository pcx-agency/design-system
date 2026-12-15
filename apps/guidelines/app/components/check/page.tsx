import type { Metadata } from "next";

import { ColorsForCheck } from "../../../components/check-colors";
import { InUseForCheck } from "../../../components/check-in-use";
import { OpeningForCheck } from "../../../components/check-opening";
import { RulesForCheck } from "../../../components/check-rules";
import { StatesForCheck } from "../../../components/check-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/check");

const links = [
  { id: "colors", name: "Colors" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForCheck = function PageForCheck() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForCheck />
      <Band />
      <ColorsForCheck />
      <StatesForCheck />
      <InUseForCheck />
      <RulesForCheck />
    </PageFrame>
  );
};

export default PageForCheck;
