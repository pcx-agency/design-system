import type { Metadata } from "next";

import { InUseForLabel } from "../../../components/label-in-use";
import { AppearanceForLabel } from "../../../components/label-look";
import { OpeningForLabel } from "../../../components/label-opening";
import { RulesForLabel } from "../../../components/label-rules";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Label: PCX brand guidelines",
};

const links = [
  { id: "look", name: "Look" },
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
