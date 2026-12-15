import type { Metadata } from "next";

import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";
import { SheetForm } from "../../../components/sheet-form";
import { SheetInUse } from "../../../components/sheet-in-use";
import { SheetOpening } from "../../../components/sheet-opening";
import { SheetRules } from "../../../components/sheet-rules";
import { SheetSides } from "../../../components/sheet-sides";
import { SheetStates } from "../../../components/sheet-states";

export const metadata: Metadata = metadataFor("/components/sheet");

const links = [
  { id: "sides", name: "Sides" },
  { id: "form", name: "Form" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const SheetPage = function SheetPage() {
  return (
    <PageFrame current="/components" links={links}>
      <SheetOpening />
      <Band />
      <SheetSides />
      <SheetForm />
      <SheetStates />
      <SheetInUse />
      <SheetRules />
    </PageFrame>
  );
};

export default SheetPage;
