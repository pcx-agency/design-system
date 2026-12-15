import type { Metadata } from "next";

import { InputInUse } from "../../../components/input-in-use";
import { InputOpening } from "../../../components/input-opening";
import { InputRules } from "../../../components/input-rules";
import { InputStates } from "../../../components/input-states";
import { InputTypes } from "../../../components/input-types";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/input");

const links = [
  { id: "types", name: "Types" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const InputPage = function InputPage() {
  return (
    <PageFrame current="/components" links={links}>
      <InputOpening />
      <Band />
      <InputTypes />
      <InputStates />
      <InputInUse />
      <InputRules />
    </PageFrame>
  );
};

export default InputPage;
