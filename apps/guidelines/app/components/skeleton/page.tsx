import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SkeletonInUse } from "../../../components/skeleton-in-use";
import { SkeletonOpening } from "../../../components/skeleton-opening";
import { SkeletonRules } from "../../../components/skeleton-rules";
import { SkeletonShapes } from "../../../components/skeleton-shapes";

export const metadata: Metadata = metadataFor("/components/skeleton");

const links = [
  { id: "shapes", name: "Shapes" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SkeletonPage = function SkeletonPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SkeletonOpening />
      <Band />
      <SkeletonShapes />
      <SkeletonInUse />
      <SkeletonRules />
    </PageFrame>
  );
};

export default SkeletonPage;
