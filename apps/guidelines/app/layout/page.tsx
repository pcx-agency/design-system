import type { Metadata } from "next";
import { Fragment } from "react";

import { CornerRoles } from "../../components/corner-roles";
import { FrameWidths } from "../../components/frame-widths";
import { LayoutOpening } from "../../components/layout-opening";
import { LayoutRules } from "../../components/layout-rules";
import { LineWeights } from "../../components/line-weights";
import { PageFoot } from "../../components/page-foot";
import { Band } from "../../components/section";
import { SpaceSteps } from "../../components/space-steps";
import { TopBar } from "../../components/top-bar";

export const metadata: Metadata = {
  title: "Layout: PCX brand guidelines",
};

const links = [
  { id: "spacing", name: "Spacing" },
  { id: "frame", name: "Frame" },
  { id: "corners", name: "Corners" },
  { id: "lines", name: "Lines" },
  { id: "rules", name: "Rules" },
];

const LayoutPage = function LayoutPage() {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current="/layout" links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        <LayoutOpening />
        <Band />
        <SpaceSteps />
        <FrameWidths />
        <CornerRoles />
        <LineWeights />
        <LayoutRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default LayoutPage;
