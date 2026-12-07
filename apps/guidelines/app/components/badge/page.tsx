import type { Metadata } from "next";
import { Fragment } from "react";

import { BadgeColors } from "../../../components/badge-colors";
import { BadgeLink } from "../../../components/badge-link";
import { BadgeOpening } from "../../../components/badge-opening";
import { BadgeRules } from "../../../components/badge-rules";
import { BadgeSizes } from "../../../components/badge-sizes";
import { PageFoot } from "../../../components/page-foot";
import { Band } from "../../../components/section";
import { TopBar } from "../../../components/top-bar";

export const metadata: Metadata = {
  title: "Badge: PCX brand guidelines",
};

const links = [
  { id: "badge", name: "Badge" },
  { id: "sizes", name: "Sizes" },
  { id: "link", name: "As a link" },
  { id: "rules", name: "Rules" },
];

const BadgePage = function BadgePage() {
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
        <BadgeOpening />
        <Band />
        <BadgeColors />
        <BadgeSizes />
        <BadgeLink />
        <BadgeRules />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default BadgePage;
