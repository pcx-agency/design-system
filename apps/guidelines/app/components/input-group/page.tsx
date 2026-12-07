import type { Metadata } from "next";

import { InputGroupInUse } from "../../../components/input-group-in-use";
import { InputGroupKinds } from "../../../components/input-group-kinds";
import { InputGroupOpening } from "../../../components/input-group-opening";
import { InputGroupRules } from "../../../components/input-group-rules";
import { InputGroupSizes } from "../../../components/input-group-sizes";
import { InputGroupStates } from "../../../components/input-group-states";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Input group: PCX brand guidelines",
};

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "sizes", name: "Sizes" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const InputGroupPage = function InputGroupPage() {
  return (
    <PageFrame current="/components" links={links}>
      <InputGroupOpening />
      <Band />
      <InputGroupKinds />
      <InputGroupSizes />
      <InputGroupStates />
      <InputGroupInUse />
      <InputGroupRules />
    </PageFrame>
  );
};

export default InputGroupPage;
