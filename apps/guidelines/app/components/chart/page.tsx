import type { Metadata } from "next";

import { ChartColors } from "../../../components/chart-colors";
import { ChartInUse } from "../../../components/chart-in-use";
import { ChartKinds } from "../../../components/chart-kinds";
import { ChartOpening } from "../../../components/chart-opening";
import { ChartRules } from "../../../components/chart-rules";
import { ChartSeries } from "../../../components/chart-series";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/chart");

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "series", name: "Series" },
  { id: "colors", name: "Colors" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ChartPage = function ChartPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ChartOpening />
      <Band />
      <ChartKinds />
      <ChartSeries />
      <ChartColors />
      <ChartInUse />
      <ChartRules />
    </PageFrame>
  );
};

export default ChartPage;
