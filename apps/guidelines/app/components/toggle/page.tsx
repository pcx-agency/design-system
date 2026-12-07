import type { Metadata } from "next";
import { Fragment } from "react";

import { PageFoot } from "../../../components/page-foot";
import { Band } from "../../../components/section";
import { ToggleIcons } from "../../../components/toggle-icons";
import { ToggleInUse } from "../../../components/toggle-in-use";
import { ToggleLooks } from "../../../components/toggle-looks";
import { ToggleOpening } from "../../../components/toggle-opening";
import { ToggleRules } from "../../../components/toggle-rules";
import { ToggleSizes } from "../../../components/toggle-sizes";
import { ToggleStates } from "../../../components/toggle-states";
import { TopBar } from "../../../components/top-bar";

export const metadata: Metadata = {
  title: "Toggle: PCX brand guidelines",
};

const links = [
  { id: "toggle", name: "Toggle" },
  { id: "sizes", name: "Sizes" },
  { id: "icons", name: "Icons" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const TogglePage = function TogglePage() {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current="/components" links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        <ToggleOpening />
        <Band />
        <ToggleLooks />
        <ToggleSizes />
        <ToggleIcons />
        <ToggleStates />
        <ToggleInUse />
        <ToggleRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default TogglePage;
