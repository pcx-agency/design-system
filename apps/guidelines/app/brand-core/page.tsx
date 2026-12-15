import type { Metadata } from "next";

import { CoreAbout } from "../../components/brand-core-about";
import { CoreArchitecture } from "../../components/brand-core-architecture";
import { CoreOpening } from "../../components/brand-core-opening";
import { CoreOrigin } from "../../components/brand-core-origin";
import { CorePositioning } from "../../components/brand-core-positioning";
import { CorePrinciples } from "../../components/brand-core-principles";
import { CoreValues } from "../../components/brand-core-values";
import { CoreVoice } from "../../components/brand-core-voice";
import { PageFrame } from "../../components/page-frame";
import { metadataFor } from "../../components/page-metadata";
import { Band } from "../../components/section";

export const metadata: Metadata = metadataFor("/brand-core");

const links = [
  { id: "positioning", name: "Positioning" },
  { id: "values", name: "Values" },
  { id: "voice", name: "Voice" },
  { id: "architecture", name: "Brand architecture" },
  { id: "origin", name: "Where PCX comes from" },
  { id: "principles", name: "Design principles" },
  { id: "about", name: "About PCX" },
];

const CorePage = function CorePage() {
  return (
    <PageFrame current="/brand-core" links={links}>
      <CoreOpening />
      <Band />
      <CorePositioning />
      <CoreValues />
      <CoreVoice />
      <CoreArchitecture />
      <CoreOrigin />
      <CorePrinciples />
      <CoreAbout />
    </PageFrame>
  );
};

export default CorePage;
