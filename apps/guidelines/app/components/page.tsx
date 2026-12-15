import type { Metadata } from "next";

import { PartNames } from "../../components/components-names";
import { ComponentsOpening } from "../../components/components-opening";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { PartsList } from "../../components/parts-list";
import { Band } from "../../components/section";
import { StatusColors } from "../../components/status-colors";

export const metadata: Metadata = metadataFor("/components");

const links = [
  { id: "parts", name: "Parts" },
  { id: "names", name: "Names of the parts" },
  { id: "status-colors", name: "Status colors" },
];

const ComponentsPage = function ComponentsPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ComponentsOpening />
      <Band />
      <PartsList />
      <PartNames />
      <StatusColors />
    </PageFrame>
  );
};

export default ComponentsPage;
