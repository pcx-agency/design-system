import type { Metadata } from "next";

import { GroupsForCard } from "../../../components/card-groups";
import { InUseForCard } from "../../../components/card-in-use";
import { KindsForCard } from "../../../components/card-kinds";
import { LinksForCard } from "../../../components/card-linked";
import { OpeningForCard } from "../../../components/card-opening";
import { RulesForCard } from "../../../components/card-rules";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/card");

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "linked", name: "Linked" },
  { id: "group", name: "Group" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForCard = function PageForCard() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForCard />
      <Band />
      <KindsForCard />
      <LinksForCard />
      <GroupsForCard />
      <InUseForCard />
      <RulesForCard />
    </PageFrame>
  );
};

export default PageForCard;
