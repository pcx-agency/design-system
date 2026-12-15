import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { InUseForTrail } from "../../../components/trail-in-use";
import { LeftOutForTrail } from "../../../components/trail-left-out";
import { LongForTrail } from "../../../components/trail-long";
import { OpeningForTrail } from "../../../components/trail-opening";
import { RulesForTrail } from "../../../components/trail-rules";
import { StatesForTrail } from "../../../components/trail-states";
import { StepsForTrail } from "../../../components/trail-steps";

export const metadata: Metadata = metadataFor("/components/trail");

const links = [
  { id: "steps", name: "Steps" },
  { id: "left-out", name: "Left out" },
  { id: "long", name: "Long trail" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForTrail = function PageForTrail() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForTrail />
      <Band />
      <StepsForTrail />
      <LeftOutForTrail />
      <LongForTrail />
      <StatesForTrail />
      <InUseForTrail />
      <RulesForTrail />
    </PageFrame>
  );
};

export default PageForTrail;
