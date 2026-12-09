import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";
import { SpinnerExamples } from "../../../components/spinner-examples";
import { SpinnerInAButton } from "../../../components/spinner-in-a-button";
import { SpinnerInUse } from "../../../components/spinner-in-use";
import { SpinnerOpening } from "../../../components/spinner-opening";
import { SpinnerRules } from "../../../components/spinner-rules";
import { SpinnerSizes } from "../../../components/spinner-sizes";

export const metadata: Metadata = {
  title: "Spinner: PCX brand guidelines",
};

const links = [
  { id: "sizes", name: "Sizes" },
  { id: "in-a-button", name: "In a button" },
  { id: "examples", name: "Examples" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SpinnerPage = function SpinnerPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SpinnerOpening />
      <Band />
      <SpinnerSizes />
      <SpinnerInAButton />
      <SpinnerExamples />
      <SpinnerInUse />
      <SpinnerRules />
    </PageFrame>
  );
};

export default SpinnerPage;
