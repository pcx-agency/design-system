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

export const metadata: Metadata = {
  title: "Brand core: PCX brand guidelines",
};

const links = [
  { id: "positioning", name: "Positioning" },
  { id: "values", name: "Values" },
  { id: "voice", name: "Voice" },
  { id: "architecture", name: "Architecture" },
  { id: "origin", name: "Origin" },
  { id: "principles", name: "Principles" },
  { id: "about", name: "About" },
];

const CorePage = function CorePage() {
  return (
    <PageFrame current="/brand-core" links={links}>
      <CoreOpening />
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
