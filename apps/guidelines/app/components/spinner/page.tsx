import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SpinnerInAButton } from "../../../components/spinner-in-a-button";
import { SpinnerInUse } from "../../../components/spinner-in-use";
import { SpinnerOpening } from "../../../components/spinner-opening";
import { SpinnerPlaces } from "../../../components/spinner-places";
import { SpinnerRules } from "../../../components/spinner-rules";
import { SpinnerSizes } from "../../../components/spinner-sizes";

export const metadata: Metadata = metadataFor("/components/spinner");

const links = [
  { id: "sizes", name: "Sizes" },
  { id: "in-a-button", name: "In a button" },
  { id: "places", name: "Places" },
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
      <SpinnerPlaces />
      <SpinnerInUse />
      <SpinnerRules />
    </PageFrame>
  );
};

export default SpinnerPage;
