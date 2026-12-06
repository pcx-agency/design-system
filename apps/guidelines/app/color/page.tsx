import type { Metadata } from "next";
import { Fragment } from "react";

import { Chips } from "../../components/brand-colors";
import { ContrastPairs } from "../../components/contrast-pairs";
import { Opening } from "../../components/opening";
import { PageFoot } from "../../components/page-foot";
import { Band } from "../../components/section";
import { ShadeScales } from "../../components/shade-scales";
import { TopBar } from "../../components/top-bar";
import { UsageRatio } from "../../components/usage-ratio";

export const metadata: Metadata = {
  title: "Color: PCX brand guidelines",
};

const links = [
  { id: "brand-colors", name: "Brand colors" },
  { id: "shade-scales", name: "Shade scales" },
  { id: "usage-ratio", name: "Usage ratio" },
  { id: "contrast-pairs", name: "Contrast pairs" },
];

const ColorPage = function ColorPage() {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current="/color" links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        <Opening />
        <Chips />
        <Band />
        <ShadeScales />
        <UsageRatio />
        <ContrastPairs />
        <PageFoot />
      </main>
    </Fragment>
  );
};

export default ColorPage;
