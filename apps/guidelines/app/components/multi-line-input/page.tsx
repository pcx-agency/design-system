import type { Metadata } from "next";

import { MultiLineInputGrows } from "../../../components/multi-line-input-grows";
import { MultiLineInputInUse } from "../../../components/multi-line-input-in-use";
import { MultiLineInputOpening } from "../../../components/multi-line-input-opening";
import { MultiLineInputRules } from "../../../components/multi-line-input-rules";
import { MultiLineInputSizes } from "../../../components/multi-line-input-sizes";
import { MultiLineInputStatuses } from "../../../components/multi-line-input-statuses";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Multi-line input: PCX brand guidelines",
};

const links = [
  { id: "sizes", name: "Sizes" },
  { id: "grows", name: "How it grows" },
  { id: "statuses", name: "Statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const MultiLineInputPage = function MultiLineInputPage() {
  return (
    <PageFrame current="/components" links={links}>
      <MultiLineInputOpening />
      <Band />
      <MultiLineInputSizes />
      <MultiLineInputGrows />
      <MultiLineInputStatuses />
      <MultiLineInputInUse />
      <MultiLineInputRules />
    </PageFrame>
  );
};

export default MultiLineInputPage;
