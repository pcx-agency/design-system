import type { Metadata } from "next";

import { InputGroupInUse } from "../../../components/input-group-in-use";
import { InputGroupKinds } from "../../../components/input-group-kinds";
import { InputGroupOpening } from "../../../components/input-group-opening";
import { InputGroupRules } from "../../../components/input-group-rules";
import { InputGroupStates } from "../../../components/input-group-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/input-group");

const links = [
  { id: "kinds", name: "Kinds" },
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
      <InputGroupStates />
      <InputGroupInUse />
      <InputGroupRules />
    </PageFrame>
  );
};

export default InputGroupPage;
