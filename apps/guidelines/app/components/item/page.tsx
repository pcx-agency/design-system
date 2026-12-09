import type { Metadata } from "next";

import { ItemInUse } from "../../../components/item-in-use";
import { ItemKinds } from "../../../components/item-kinds";
import { ItemLinks } from "../../../components/item-links";
import { ItemOpening } from "../../../components/item-opening";
import { ItemRules } from "../../../components/item-rules";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Item: PCX brand guidelines",
};

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "linked", name: "Linked" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ItemPage = function ItemPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ItemOpening />
      <Band />
      <ItemKinds />
      <ItemLinks />
      <ItemInUse />
      <ItemRules />
    </PageFrame>
  );
};

export default ItemPage;
