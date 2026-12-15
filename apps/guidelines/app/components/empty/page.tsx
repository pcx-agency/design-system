import type { Metadata } from "next";

import { EmptyColors } from "../../../components/empty-colors";
import { EmptyInUse } from "../../../components/empty-in-use";
import { EmptyKinds } from "../../../components/empty-kinds";
import { EmptyOpening } from "../../../components/empty-opening";
import { EmptyRules } from "../../../components/empty-rules";
import { EmptySearch } from "../../../components/empty-search";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/empty");

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "colors", name: "Colors" },
  { id: "search", name: "Search" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const EmptyPage = function EmptyPage() {
  return (
    <PageFrame current="/components" links={links}>
      <EmptyOpening />
      <Band />
      <EmptyKinds />
      <EmptyColors />
      <EmptySearch />
      <EmptyInUse />
      <EmptyRules />
    </PageFrame>
  );
};

export default EmptyPage;
