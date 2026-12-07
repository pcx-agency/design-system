import type { Metadata } from "next";

import { LooksForLabel } from "../../../components/label-looks";
import { OpeningForLabel } from "../../../components/label-opening";
import { RulesForLabel } from "../../../components/label-rules";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Label: PCX brand guidelines",
};

const links = [
  { id: "looks", name: "Looks" },
  { id: "rules", name: "Rules" },
];

const PageForLabel = function PageForLabel() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForLabel />
      <Band />
      <LooksForLabel />
      <RulesForLabel />
    </PageFrame>
  );
};

export default PageForLabel;
