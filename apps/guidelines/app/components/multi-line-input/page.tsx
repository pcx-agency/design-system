import type { Metadata } from "next";

import { MultiLineInputGrows } from "../../../components/multi-line-input-grows";
import { MultiLineInputInUse } from "../../../components/multi-line-input-in-use";
import { MultiLineInputOpening } from "../../../components/multi-line-input-opening";
import { MultiLineInputRules } from "../../../components/multi-line-input-rules";
import { MultiLineInputStatuses } from "../../../components/multi-line-input-statuses";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/multi-line-input");

const links = [
  { id: "grows", name: "How it grows" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const MultiLineInputPage = function MultiLineInputPage() {
  return (
    <PageFrame current="/components" links={links}>
      <MultiLineInputOpening />
      <Band />
      <MultiLineInputGrows />
      <MultiLineInputStatuses />
      <MultiLineInputInUse />
      <MultiLineInputRules />
    </PageFrame>
  );
};

export default MultiLineInputPage;
