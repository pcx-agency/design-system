import type { Metadata } from "next";
import { Fragment } from "react";

import { PageFoot } from "../../components/page-foot";
import { Band } from "../../components/section";
import { TopBar } from "../../components/top-bar";
import { TypeInUse } from "../../components/type-in-use";
import { TypeOpening } from "../../components/type-opening";
import { TypeRules } from "../../components/type-rules";
import { TypeScale } from "../../components/type-scale";
import { TypeWeights } from "../../components/type-weights";

export const metadata: Metadata = {
  title: "Typography: PCX brand guidelines",
};

const links = [
  { id: "weights", name: "Weights" },
  { id: "scale", name: "Scale" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const TypographyPage = function TypographyPage() {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current="/typography" links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        <TypeOpening />
        <Band />
        <TypeWeights />
        <TypeScale />
        <TypeInUse />
        <TypeRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default TypographyPage;
