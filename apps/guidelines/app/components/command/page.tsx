import type { Metadata } from "next";

import { InDialogForCommand } from "../../../components/command-dialog";
import { GroupsForCommand } from "../../../components/command-groups";
import { InUseForCommand } from "../../../components/command-in-use";
import { OpeningForCommand } from "../../../components/command-opening";
import { RulesForCommand } from "../../../components/command-rules";
import { StatesForCommand } from "../../../components/command-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/command");

const links = [
  { id: "in-a-dialog", name: "In a dialog" },
  { id: "groups", name: "Groups" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const PageForCommand = function PageForCommand() {
  return (
    <PageFrame current="/components" links={links}>
      <OpeningForCommand />
      <Band />
      <InDialogForCommand />
      <GroupsForCommand />
      <StatesForCommand />
      <InUseForCommand />
      <RulesForCommand />
    </PageFrame>
  );
};

export default PageForCommand;
