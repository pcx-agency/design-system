import type { Metadata } from "next";
import { Fragment } from "react";

import { PageFoot } from "../../../components/page-foot";
import { Band } from "../../../components/section";
import { SeparatorInUse } from "../../../components/separator-in-use";
import { SeparatorOpening } from "../../../components/separator-opening";
import { SeparatorRules } from "../../../components/separator-rules";
import { SeparatorVariants } from "../../../components/separator-variants";
import { TopBar } from "../../../components/top-bar";

export const metadata: Metadata = {
  title: "Separator: PCX brand guidelines",
};

const links = [
  { id: "separator", name: "Separator" },
  { id: "use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SeparatorPage = function SeparatorPage() {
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
        <SeparatorOpening />
        <Band />
        <SeparatorVariants />
        <SeparatorInUse />
        <SeparatorRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default SeparatorPage;
