import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { ToastAction } from "../../../components/toast-action";
import { ToastInUse } from "../../../components/toast-in-use";
import { ToastOpening } from "../../../components/toast-opening";
import { ToastRules } from "../../../components/toast-rules";
import { ToastStack } from "../../../components/toast-stack";
import { ToastStates } from "../../../components/toast-states";
import { ToastStatuses } from "../../../components/toast-statuses";

export const metadata: Metadata = metadataFor("/components/toast");

const links = [
  { id: "statuses", name: "Statuses" },
  { id: "stack", name: "Stack" },
  { id: "with-an-action", name: "With an action" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

// Every example of the page is a screen of the sample tool with a toaster of its own, so each
// toast comes in beside the button that sent it, at every width.
const ToastPage = function ToastPage() {
  return (
    <PageFrame current="/components" links={links}>
      <ToastOpening />
      <Band />
      <ToastStatuses />
      <ToastStack />
      <ToastAction />
      <ToastStates />
      <ToastInUse />
      <ToastRules />
    </PageFrame>
  );
};

export default ToastPage;
