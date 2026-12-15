import type { Metadata } from "next";

import { BadgeColors } from "../../../components/badge-colors";
import { BadgeInUse } from "../../../components/badge-in-use";
import { BadgeLink } from "../../../components/badge-link";
import { BadgeOpening } from "../../../components/badge-opening";
import { BadgeRules } from "../../../components/badge-rules";
import { BadgeSizes } from "../../../components/badge-sizes";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/badge");

const links = [
  { id: "colors", name: "Colors" },
  { id: "sizes", name: "Sizes" },
  { id: "link", name: "As a link" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const BadgePage = function BadgePage() {
  return (
    <PageFrame current="/components" links={links}>
      <BadgeOpening />
      <Band />
      <BadgeColors />
      <BadgeSizes />
      <BadgeLink />
      <BadgeInUse />
      <BadgeRules />
    </PageFrame>
  );
};

export default BadgePage;
