import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { ResizableDirections } from "../../../components/resizable-directions";
import { ResizableInUse } from "../../../components/resizable-in-use";
import { ResizableLimits } from "../../../components/resizable-limits";
import { ResizableOpening } from "../../../components/resizable-opening";
import { ResizableRules } from "../../../components/resizable-rules";
import { ResizableStates } from "../../../components/resizable-states";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/resizable");

const links = [
  { id: "directions", name: "Directions" },
  { id: "limits", name: "Limits" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ResizablePage = function ResizablePage() {
  return (
    <PageFrame current="/components" links={links}>
      <ResizableOpening />
      <Band />
      <ResizableDirections />
      <ResizableLimits />
      <ResizableStates />
      <ResizableInUse />
      <ResizableRules />
    </PageFrame>
  );
};

export default ResizablePage;
