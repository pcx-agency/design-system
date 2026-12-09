import type { Metadata } from "next";

import { OneTimeCodeGroups } from "../../../components/one-time-code-groups";
import { OneTimeCodeInUse } from "../../../components/one-time-code-in-use";
import { OneTimeCodeOpening } from "../../../components/one-time-code-opening";
import { OneTimeCodeRules } from "../../../components/one-time-code-rules";
import { OneTimeCodeStates } from "../../../components/one-time-code-states";
import { PageFrame } from "../../../components/page-frame";
import { Band } from "../../../components/section";

export const metadata: Metadata = {
  title: "One-time code: PCX brand guidelines",
};

const links = [
  { id: "groups", name: "Groups" },
  { id: "states", name: "States and statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const OneTimeCodePage = function OneTimeCodePage() {
  return (
    <PageFrame current="/components" links={links}>
      <OneTimeCodeOpening />
      <Band />
      <OneTimeCodeGroups />
      <OneTimeCodeStates />
      <OneTimeCodeInUse />
      <OneTimeCodeRules />
    </PageFrame>
  );
};

export default OneTimeCodePage;
