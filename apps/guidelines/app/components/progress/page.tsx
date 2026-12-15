import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { ProgressColors } from "../../../components/progress-colors";
import { ProgressInUse } from "../../../components/progress-in-use";
import { ProgressOpening } from "../../../components/progress-opening";
import { ProgressRules } from "../../../components/progress-rules";
import { ProgressStates } from "../../../components/progress-states";
import { ProgressUnknown } from "../../../components/progress-unknown";
import { ProgressValues } from "../../../components/progress-values";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/progress");

const links = [
  { id: "values", name: "Values" },
  { id: "colors", name: "Colors" },
  { id: "unknown", name: "Unknown" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ProgressPage = function ProgressPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ProgressOpening />
      <Band />
      <ProgressValues />
      <ProgressColors />
      <ProgressUnknown />
      <ProgressStates />
      <ProgressInUse />
      <ProgressRules />
    </PageFrame>
  );
};

export default ProgressPage;
