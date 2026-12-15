import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { PaginationEnds } from "../../../components/pagination-ends";
import { PaginationInUse } from "../../../components/pagination-in-use";
import { PaginationOpening } from "../../../components/pagination-opening";
import { PaginationPages } from "../../../components/pagination-pages";
import { PaginationRules } from "../../../components/pagination-rules";
import { PaginationSimple } from "../../../components/pagination-simple";
import { PaginationStates } from "../../../components/pagination-states";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/pagination");

const links = [
  { id: "run", name: "Run" },
  { id: "ends", name: "Ends" },
  { id: "simple", name: "Simple" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PaginationPage = function PaginationPage() {
  return (
    <PageFrame current="/components" links={links}>
      <PaginationOpening />
      <Band />
      <PaginationPages />
      <PaginationEnds />
      <PaginationSimple />
      <PaginationStates />
      <PaginationInUse />
      <PaginationRules />
    </PageFrame>
  );
};

export default PaginationPage;
