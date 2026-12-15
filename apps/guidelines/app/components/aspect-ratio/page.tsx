import type { Metadata } from "next";

import { AspectRatioInUse } from "../../../components/aspect-ratio-in-use";
import { AspectRatioOpening } from "../../../components/aspect-ratio-opening";
import { AspectRatioRatios } from "../../../components/aspect-ratio-ratios";
import { AspectRatioRules } from "../../../components/aspect-ratio-rules";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/aspect-ratio");

const links = [
  { id: "ratios", name: "Ratios" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const AspectRatioPage = function AspectRatioPage() {
  return (
    <PageFrame current="/components" links={links}>
      <AspectRatioOpening />
      <Band />
      <AspectRatioRatios />
      <AspectRatioInUse />
      <AspectRatioRules />
    </PageFrame>
  );
};

export default AspectRatioPage;
