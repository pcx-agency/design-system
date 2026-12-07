import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";
import { SliderColors } from "../../../components/slider-colors";
import { SliderInUse } from "../../../components/slider-in-use";
import { SliderOpening } from "../../../components/slider-opening";
import { SliderRules } from "../../../components/slider-rules";
import { SliderStatuses } from "../../../components/slider-statuses";
import { SliderValues } from "../../../components/slider-values";

export const metadata: Metadata = {
  title: "Slider: PCX brand guidelines",
};

const links = [
  { id: "colors", name: "Colors" },
  { id: "values", name: "Values" },
  { id: "statuses", name: "Statuses" },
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
