import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";
import { SeparatorInUse } from "../../../components/separator-in-use";
import { SeparatorOpening } from "../../../components/separator-opening";
import { SeparatorRules } from "../../../components/separator-rules";
import { SeparatorVariants } from "../../../components/separator-variants";

export const metadata: Metadata = {
  title: "Separator: PCX brand guidelines",
};

const links = [
  { id: "variants", name: "Variants" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SeparatorPage = function SeparatorPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SeparatorOpening />
      <Band />
      <SeparatorVariants />
      <SeparatorInUse />
      <SeparatorRules />
    </PageFrame>
  );
};

export default SeparatorPage;
