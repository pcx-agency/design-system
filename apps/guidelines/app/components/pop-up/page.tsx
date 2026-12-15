import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { PopUpAligns } from "../../../components/pop-up-aligns";
import { PopUpForm } from "../../../components/pop-up-form";
import { PopUpInUse } from "../../../components/pop-up-in-use";
import { PopUpOpening } from "../../../components/pop-up-opening";
import { PopUpRules } from "../../../components/pop-up-rules";
import { PopUpSides } from "../../../components/pop-up-sides";
import { PopUpStates } from "../../../components/pop-up-states";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/pop-up");

const links = [
  { id: "sides", name: "Sides" },
  { id: "alignments", name: "Alignments" },
  { id: "form", name: "Form" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PopUpPage = function PopUpPage() {
  return (
    <PageFrame current="/components" links={links}>
      <PopUpOpening />
      <Band />
      <PopUpSides />
      <PopUpAligns />
      <PopUpForm />
      <PopUpStates />
      <PopUpInUse />
      <PopUpRules />
    </PageFrame>
  );
};

export default PopUpPage;
