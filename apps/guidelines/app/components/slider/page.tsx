import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SliderColors } from "../../../components/slider-colors";
import { SliderInUse } from "../../../components/slider-in-use";
import { SliderOpening } from "../../../components/slider-opening";
import { SliderRules } from "../../../components/slider-rules";
import { SliderStatuses } from "../../../components/slider-statuses";
import { SliderValues } from "../../../components/slider-values";

export const metadata: Metadata = metadataFor("/components/slider");

const links = [
  { id: "colors", name: "Colors" },
  { id: "values", name: "Values" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SliderPage = function SliderPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SliderOpening />
      <Band />
      <SliderColors />
      <SliderValues />
      <SliderStatuses />
      <SliderInUse />
      <SliderRules />
    </PageFrame>
  );
};

export default SliderPage;
