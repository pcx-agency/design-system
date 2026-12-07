import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";
import { SelectInUse } from "../../../components/select-in-use";
import { SelectOpening } from "../../../components/select-opening";
import { SelectRules } from "../../../components/select-rules";
import { SelectSizes } from "../../../components/select-sizes";
import { SelectStates } from "../../../components/select-states";

export const metadata: Metadata = {
  title: "Select: PCX brand guidelines",
};

const links = [
  { id: "sizes", name: "Sizes" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SelectPage = function SelectPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SelectOpening />
      <Band />
      <SelectSizes />
      <SelectStates />
      <SelectInUse />
      <SelectRules />
    </PageFrame>
  );
};

export default SelectPage;
