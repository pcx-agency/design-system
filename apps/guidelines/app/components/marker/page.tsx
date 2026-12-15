import type { Metadata } from "next";

import { MarkerColors } from "../../../components/marker-colors";
import { MarkerForms } from "../../../components/marker-forms";
import { MarkerInUse } from "../../../components/marker-in-use";
import { MarkerOpening } from "../../../components/marker-opening";
import { MarkerRules } from "../../../components/marker-rules";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/marker");

const links = [
  { id: "colors", name: "Colors" },
  { id: "forms", name: "Forms" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const MarkerPage = function MarkerPage() {
  return (
    <PageFrame current="/components" links={links}>
      <MarkerOpening />
      <Band />
      <MarkerColors />
      <MarkerForms />
      <MarkerInUse />
      <MarkerRules />
    </PageFrame>
  );
};

export default MarkerPage;
