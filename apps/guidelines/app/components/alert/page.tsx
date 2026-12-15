import type { Metadata } from "next";

import { AlertActions } from "../../../components/alert-actions";
import { AlertForm } from "../../../components/alert-form";
import { AlertInUse } from "../../../components/alert-in-use";
import { AlertOpening } from "../../../components/alert-opening";
import { AlertRules } from "../../../components/alert-rules";
import { AlertStatuses } from "../../../components/alert-statuses";
import { AlertUrgent } from "../../../components/alert-urgent";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/alert");

const links = [
  { id: "statuses", name: "Statuses" },
  { id: "actions", name: "Actions" },
  { id: "polite-and-urgent", name: "Polite and urgent" },
  { id: "with-a-form", name: "With a form" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const AlertPage = function AlertPage() {
  return (
    <PageFrame current="/components" links={links}>
      <AlertOpening />
      <Band />
      <AlertStatuses />
      <AlertActions />
      <AlertUrgent />
      <AlertForm />
      <AlertInUse />
      <AlertRules />
    </PageFrame>
  );
};

export default AlertPage;
