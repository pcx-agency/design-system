import type { Metadata } from "next";

import { IconographyInUse } from "../../components/iconography-in-use";
import { IconographyOpening } from "../../components/iconography-opening";
import { IconographyRules } from "../../components/iconography-rules";
import { IconographySizes } from "../../components/iconography-sizes";
import { PageFrame } from "../../components/page-frame";
import { Band } from "../../components/section";

export const metadata: Metadata = {
  title: "Iconography: PCX brand guidelines",
};

const links = [
  { id: "sizes", name: "Sizes and line" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const IconographyPage = function IconographyPage() {
  return (
    <PageFrame current="/iconography" links={links}>
      <IconographyOpening />
      <Band />
      <IconographySizes />
      <IconographyInUse />
      <IconographyRules />
    </PageFrame>
  );
};

export default IconographyPage;
