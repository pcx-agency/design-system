import type { Metadata } from "next";

import { ButtonGroupInUse } from "../../../components/button-group-in-use";
import { ButtonGroupKinds } from "../../../components/button-group-kinds";
import { ButtonGroupOpening } from "../../../components/button-group-opening";
import { ButtonGroupRules } from "../../../components/button-group-rules";
import { ButtonGroupSizes } from "../../../components/button-group-sizes";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/button-group");

const links = [
  { id: "kinds", name: "Kinds" },
  { id: "sizes", name: "Sizes" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const ButtonGroupPage = function ButtonGroupPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ButtonGroupOpening />
      <Band />
      <ButtonGroupKinds />
      <ButtonGroupSizes />
      <ButtonGroupInUse />
      <ButtonGroupRules />
    </PageFrame>
  );
};

export default ButtonGroupPage;
