import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { DirectionsForScroll } from "../../../components/scroll-area-directions";
import { InUseForScroll } from "../../../components/scroll-area-in-use";
import { OpeningForScroll } from "../../../components/scroll-area-opening";
import { RulesForScroll } from "../../../components/scroll-area-rules";
import { StatesForScroll } from "../../../components/scroll-area-states";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/scroll-area");

const links = [
  { id: "directions", name: "Directions" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForScroll = function PageForScroll() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForScroll />
      <Band />
      <DirectionsForScroll />
      <StatesForScroll />
      <InUseForScroll />
      <RulesForScroll />
    </PageFrame>
  );
};

export default PageForScroll;
