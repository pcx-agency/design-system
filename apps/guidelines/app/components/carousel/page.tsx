import type { Metadata } from "next";

import { InUseForCarousel } from "../../../components/carousel-in-use";
import { OpeningForCarousel } from "../../../components/carousel-opening";
import { RulesForCarousel } from "../../../components/carousel-rules";
import { SlidesForCarousel } from "../../../components/carousel-slides";
import { StatesForCarousel } from "../../../components/carousel-states";
import { ColumnForCarousel } from "../../../components/carousel-vertical";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/carousel");

const links = [
  { id: "slides", name: "Slides" },
  { id: "vertical", name: "Vertical" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForCarousel = function PageForCarousel() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForCarousel />
      <Band />
      <SlidesForCarousel />
      <ColumnForCarousel />
      <StatesForCarousel />
      <InUseForCarousel />
      <RulesForCarousel />
    </PageFrame>
  );
};

export default PageForCarousel;
