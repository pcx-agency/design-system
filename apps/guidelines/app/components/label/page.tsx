import type { Metadata } from "next";

import { InUseForLabel } from "../../../components/label-in-use";
import { AppearanceForLabel } from "../../../components/label-look";
import { OpeningForLabel } from "../../../components/label-opening";
import { RulesForLabel } from "../../../components/label-rules";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/label");

const links = [
  { id: "looks", name: "Looks" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForLabel = function PageForLabel() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForLabel />
      <Band />
      <AppearanceForLabel />
      <InUseForLabel />
      <RulesForLabel />
    </PageFrame>
  );
};

export default PageForLabel;
