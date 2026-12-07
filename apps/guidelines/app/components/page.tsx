import type { Metadata } from "next";

import { ComponentsOpening } from "../../components/components-opening";
import { PageFrame } from "../../components/page-frame";
import { PartsList } from "../../components/parts-list";
import { Band } from "../../components/section";
import { StatusColors } from "../../components/status-colors";

export const metadata: Metadata = {
  title: "Components: PCX brand guidelines",
};

const links = [
  { id: "parts", name: "Parts" },
  { id: "status-colors", name: "Status colors" },
];

const ComponentsPage = function ComponentsPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ComponentsOpening />
      <Band />
      <PartsList />
      <StatusColors />
    </PageFrame>
  );
};

export default ComponentsPage;
