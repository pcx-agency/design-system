import type { Metadata } from "next";

import { NativeSelectInUse } from "../../../components/native-select-in-use";
import { NativeSelectOpening } from "../../../components/native-select-opening";
import { NativeSelectRules } from "../../../components/native-select-rules";
import { NativeSelectSizes } from "../../../components/native-select-sizes";
import { NativeSelectStates } from "../../../components/native-select-states";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "Native select: PCX brand guidelines",
};

const links = [
  { id: "sizes", name: "Sizes" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const NativeSelectPage = function NativeSelectPage() {
  return (
    <PageFrame current="/components" links={links}>
      <NativeSelectOpening />
      <Band />
      <NativeSelectSizes />
      <NativeSelectStates />
      <NativeSelectInUse />
      <NativeSelectRules />
    </PageFrame>
  );
};

export default NativeSelectPage;
