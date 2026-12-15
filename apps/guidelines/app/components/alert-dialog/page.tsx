import type { Metadata } from "next";

import { AlertDialogConfirmation } from "../../../components/alert-dialog-confirmation";
import { AlertDialogDelete } from "../../../components/alert-dialog-delete";
import { AlertDialogInUse } from "../../../components/alert-dialog-in-use";
import { AlertDialogOpening } from "../../../components/alert-dialog-opening";
import { AlertDialogRules } from "../../../components/alert-dialog-rules";
import { AlertDialogStates } from "../../../components/alert-dialog-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/alert-dialog");

const links = [
  { id: "confirmation", name: "Confirmation" },
  { id: "deleting", name: "Deleting" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const AlertDialogPage = function AlertDialogPage() {
  return (
    <PageFrame current="/components" links={links}>
      <AlertDialogOpening />
      <Band />
      <AlertDialogConfirmation />
      <AlertDialogDelete />
      <AlertDialogStates />
      <AlertDialogInUse />
      <AlertDialogRules />
    </PageFrame>
  );
};

export default AlertDialogPage;
