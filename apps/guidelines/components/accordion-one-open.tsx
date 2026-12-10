"use client";

import { Accordion } from "@pcx-agency/design-system/components/accordion";
import { useState } from "react";

import { questions } from "./accordion-data";
import { AccordionQuestions } from "./accordion-items";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";

// An accordion that keeps one item open: opening another closes the first. The item that is
// open is read out beside it.
export const AccordionOneOpen = function AccordionOneOpen() {
  const [value, setValue] = useState<string[]>(["copy"]);
  const open = questions.find((entry) => entry.value === value[0]);

  return (
    <Section
      id="one-open"
      title="One open"
      text="The default way: a person reads one answer at a time, and opening another closes the first. An open item can still be closed."
      head={
        <Readout label="Open item" className="mt-7">
          {open?.question ?? readoutWords.none}
        </Readout>
      }>
      <Accordion value={value} onValueChange={setValue}>
        <AccordionQuestions sectionId="one-open" />
      </Accordion>
    </Section>
  );
};
