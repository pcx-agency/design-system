import type { Metadata } from "next";

import { AnatomyForField } from "../../../components/field-anatomy";
import { ControlsForField } from "../../../components/field-controls";
import { GroupsForField } from "../../../components/field-groups";
import { InUseForField } from "../../../components/field-in-use";
import { LayoutsForField } from "../../../components/field-layouts";
import { OpeningForField } from "../../../components/field-opening";
import { RulesForField } from "../../../components/field-rules";
import { StatusesForField } from "../../../components/field-statuses";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/field");

const links = [
  { id: "anatomy", name: "Anatomy" },
  { id: "layouts", name: "Layouts" },
  { id: "controls", name: "Controls" },
  { id: "groups", name: "Groups" },
  { id: "statuses", name: "Statuses" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForField = function PageForField() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForField />
      <Band />
      <AnatomyForField />
      <LayoutsForField />
      <ControlsForField />
      <GroupsForField />
      <StatusesForField />
      <InUseForField />
      <RulesForField />
    </PageFrame>
  );
};

export default PageForField;
