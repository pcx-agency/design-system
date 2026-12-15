import type { Metadata } from "next";

import { IconographyInUse } from "../../components/iconography-in-use";
import { IconographyMotion } from "../../components/iconography-motion";
import { IconographyOpening } from "../../components/iconography-opening";
import { IconographyRules } from "../../components/iconography-rules";
import { IconographySizes } from "../../components/iconography-sizes";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/iconography");

const links = [
  { id: "sizes", name: "Sizes and line" },
  { id: "in-use", name: "In use" },
  { id: "motion", name: "Motion" },
  { id: "rules", name: "Rules" },
];

const IconographyPage = function IconographyPage() {
  return (
    <PageFrame current="/iconography" links={links}>
      <IconographyOpening />
      <Band />
      <IconographySizes />
      <IconographyInUse />
      <IconographyMotion />
      <IconographyRules />
    </PageFrame>
  );
};

export default IconographyPage;
