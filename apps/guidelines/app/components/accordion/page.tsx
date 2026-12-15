import type { Metadata } from "next";

import { AccordionInUse } from "../../../components/accordion-in-use";
import { AccordionManyOpen } from "../../../components/accordion-many-open";
import { AccordionOneOpen } from "../../../components/accordion-one-open";
import { AccordionOpening } from "../../../components/accordion-opening";
import { AccordionRules } from "../../../components/accordion-rules";
import { AccordionStates } from "../../../components/accordion-states";
import { PageFrame } from "../../../components/page-frame";
import { metadataFor } from "../../../components/page-metadata";
import { Band } from "../../../components/section";

export const metadata: Metadata = metadataFor("/components/accordion");

const links = [
  { id: "one-open", name: "One open" },
  { id: "many-open", name: "Many open" },
  { id: "states", name: "States" },
  { id: "in-use", name: "In use" },
  { id: "rules", name: "Rules" },
];

const AccordionPage = function AccordionPage() {
  return (
    <PageFrame current="/components" links={links}>
      <AccordionOpening />
      <Band />
      <AccordionOneOpen />
      <AccordionManyOpen />
      <AccordionStates />
      <AccordionInUse />
      <AccordionRules />
    </PageFrame>
  );
};

export default AccordionPage;
