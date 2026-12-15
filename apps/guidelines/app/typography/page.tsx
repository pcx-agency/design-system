import type { Metadata } from "next";

import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";
import { TypeInUse } from "../../components/type-in-use";
import { TypeMarker } from "../../components/type-marker";
import { TypeMeasures } from "../../components/type-measures";
import { TypeOpening } from "../../components/type-opening";
import { TypeRules } from "../../components/type-rules";
import { TypeScale } from "../../components/type-scale";
import { TypeWeights } from "../../components/type-weights";

export const metadata: Metadata = metadataFor("/typography");

const links = [
  { id: "weights", name: "Weights" },
  { id: "scale", name: "Scale" },
  { id: "measure", name: "Measure and spacing" },
  { id: "in-use", name: "In use" },
  { id: "marker", name: "Marker" },
  { id: "rules", name: "Rules" },
];

const TypographyPage = function TypographyPage() {
  return (
    <PageFrame current="/typography" links={links}>
      <TypeOpening />
      <Band />
      <TypeWeights />
      <TypeScale />
      <TypeMeasures />
      <TypeInUse />
      <TypeMarker />
      <TypeRules />
    </PageFrame>
  );
};

export default TypographyPage;
