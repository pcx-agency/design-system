import type { Metadata } from "next";

import { DialogForm } from "../../../components/dialog-form";
import { DialogInUse } from "../../../components/dialog-in-use";
import { DialogOpening } from "../../../components/dialog-opening";
import { DialogRules } from "../../../components/dialog-rules";
import { DialogScroll } from "../../../components/dialog-scroll";
import { DialogStates } from "../../../components/dialog-states";
import { DialogWidths } from "../../../components/dialog-widths";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/dialog");

const links = [
  { id: "form", name: "Form" },
  { id: "scroll", name: "Scroll" },
  { id: "widths", name: "Widths" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const DialogPage = function DialogPage() {
  return (
    <PageFrame current="/components" links={links}>
      <DialogOpening />
      <Band />
      <DialogForm />
      <DialogScroll />
      <DialogWidths />
      <DialogStates />
      <DialogInUse />
      <DialogRules />
    </PageFrame>
  );
};

export default DialogPage;
