import type { Metadata } from "next";

import { ComboBoxGroups } from "../../../components/combo-box-groups";
import { ComboBoxInUse } from "../../../components/combo-box-in-use";
import { ComboBoxMany } from "../../../components/combo-box-many";
import { ComboBoxOpening } from "../../../components/combo-box-opening";
import { ComboBoxRules } from "../../../components/combo-box-rules";
import { ComboBoxStates } from "../../../components/combo-box-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/combo-box");

const links = [
  { id: "groups", name: "Groups" },
  { id: "many", name: "Many" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ComboBoxPage = function ComboBoxPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ComboBoxOpening />
      <Band />
      <ComboBoxGroups />
      <ComboBoxMany />
      <ComboBoxStates />
      <ComboBoxInUse />
      <ComboBoxRules />
    </PageFrame>
  );
};

export default ComboBoxPage;
