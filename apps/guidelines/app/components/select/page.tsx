import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SelectInUse } from "../../../components/select-in-use";
import { SelectOpening } from "../../../components/select-opening";
import { SelectRules } from "../../../components/select-rules";
import { SelectStates } from "../../../components/select-states";

export const metadata: Metadata = metadataFor("/components/select");

const links = [
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SelectPage = function SelectPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SelectOpening />
      <Band />
      <SelectStates />
      <SelectInUse />
      <SelectRules />
    </PageFrame>
  );
};

export default SelectPage;
