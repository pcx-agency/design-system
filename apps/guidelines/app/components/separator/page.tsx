import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SeparatorInUse } from "../../../components/separator-in-use";
import { SeparatorLooks } from "../../../components/separator-looks";
import { SeparatorOpening } from "../../../components/separator-opening";
import { SeparatorRules } from "../../../components/separator-rules";

export const metadata: Metadata = metadataFor("/components/separator");

const links = [
  { id: "looks", name: "Looks" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SeparatorPage = function SeparatorPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SeparatorOpening />
      <Band />
      <SeparatorLooks />
      <SeparatorInUse />
      <SeparatorRules />
    </PageFrame>
  );
};

export default SeparatorPage;
