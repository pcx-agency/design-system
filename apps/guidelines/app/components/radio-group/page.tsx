import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { RadioGroupColors } from "../../../components/radio-group-colors";
import { RadioGroupDirections } from "../../../components/radio-group-directions";
import { RadioGroupInUse } from "../../../components/radio-group-in-use";
import { RadioGroupOpening } from "../../../components/radio-group-opening";
import { RadioGroupRules } from "../../../components/radio-group-rules";
import { RadioGroupStates } from "../../../components/radio-group-states";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/radio-group");

const links = [
  { id: "colors", name: "Colors" },
  { id: "directions", name: "Directions" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const RadioGroupPage = function RadioGroupPage() {
  return (
    <PageFrame current="/components" links={links}>
      <RadioGroupOpening />
      <Band />
      <RadioGroupColors />
      <RadioGroupDirections />
      <RadioGroupStates />
      <RadioGroupInUse />
      <RadioGroupRules />
    </PageFrame>
  );
};

export default RadioGroupPage;
