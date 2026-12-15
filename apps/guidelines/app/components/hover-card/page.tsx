import type { Metadata } from "next";

import { InUseForHoverCard } from "../../../components/hover-card-in-use";
import { InlineForHoverCard } from "../../../components/hover-card-inline";
import { OpeningForHoverCard } from "../../../components/hover-card-opening";
import { RulesForHoverCard } from "../../../components/hover-card-rules";
import { SidesForHoverCard } from "../../../components/hover-card-sides";
import { StatesForHoverCard } from "../../../components/hover-card-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/hover-card");

const links = [
  { id: "link", name: "Link" },
  { id: "sides", name: "Sides" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForHoverCard = function PageForHoverCard() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForHoverCard />
      <Band />
      <InlineForHoverCard />
      <SidesForHoverCard />
      <StatesForHoverCard />
      <InUseForHoverCard />
      <RulesForHoverCard />
    </PageFrame>
  );
};

export default PageForHoverCard;
