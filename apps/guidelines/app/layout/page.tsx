import type { Metadata } from "next";

import { CornerRoles } from "../../components/corner-roles";
import { FrameWidths } from "../../components/frame-widths";
import { LayoutOpening } from "../../components/layout-opening";
import { LayoutRules } from "../../components/layout-rules";
import { LineWeights } from "../../components/line-weights";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";
import { SpaceSteps } from "../../components/space-steps";

export const metadata: Metadata = metadataFor("/layout");

const links = [
  { id: "spacing", name: "Spacing" },
  { id: "frame", name: "Frame" },
  { id: "corners", name: "Corners" },
  { id: "lines", name: "Lines" },
  { id: "rules", name: "Rules" },
];

const LayoutPage = function LayoutPage() {
  return (
    <PageFrame current="/layout" links={links}>
      <LayoutOpening />
      <Band />
      <SpaceSteps />
      <FrameWidths />
      <CornerRoles />
      <LineWeights />
      <LayoutRules />
    </PageFrame>
  );
};

export default LayoutPage;
