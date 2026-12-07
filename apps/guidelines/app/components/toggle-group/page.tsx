import type { Metadata } from "next";
import { Fragment } from "react";

import { PageFoot } from "../../../components/page-foot";
import { Band } from "../../../components/section";
import { ToggleGroupChoice } from "../../../components/toggle-group-choice";
import { ToggleGroupInUse } from "../../../components/toggle-group-in-use";
import { ToggleGroupLooks } from "../../../components/toggle-group-looks";
import { ToggleGroupOpening } from "../../../components/toggle-group-opening";
import { ToggleGroupRules } from "../../../components/toggle-group-rules";
import { TopBar } from "../../../components/top-bar";

export const metadata: Metadata = {
  title: "Toggle group: PCX brand guidelines",
};

const links = [
  { id: "looks", name: "Looks" },
  { id: "choice", name: "Choice" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ToggleGroupPage = function ToggleGroupPage() {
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
        <ToggleGroupOpening />
        <Band />
        <ToggleGroupLooks />
        <ToggleGroupChoice />
        <ToggleGroupInUse />
        <ToggleGroupRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default ToggleGroupPage;
