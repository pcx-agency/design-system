import type { Metadata } from "next";

import { ColorsForBrand } from "../../components/brand-colors";
import { ColorOpening } from "../../components/color-opening";
import { ColorRules } from "../../components/color-rules";
import { ContrastPairs } from "../../components/contrast-pairs";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";
import { ShadeScales } from "../../components/shade-scales";
import { UsageRatio } from "../../components/usage-ratio";

export const metadata: Metadata = metadataFor("/color");

const links = [
  { id: "brand-colors", name: "Brand colors" },
  { id: "shade-scales", name: "Shade scales" },
  { id: "usage-ratio", name: "Usage ratio" },
  { id: "contrast-pairs", name: "Contrast pairs" },
  { id: "rules", name: "Rules" },
];

const ColorPage = function ColorPage() {
  return (
    <PageFrame current="/color" links={links}>
      <ColorOpening />
      <Band />
      <ColorsForBrand />
      <ShadeScales />
      <UsageRatio />
      <ContrastPairs />
      <ColorRules />
    </PageFrame>
  );
};

export default ColorPage;
