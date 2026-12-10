"use client";

import { Accordion } from "@pcx-agency/design-system/components/accordion";
import { useState } from "react";

import { questions } from "./accordion-data";
import { AccordionQuestions } from "./accordion-items";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { Section } from "./section";

// An accordion with `multiple`: every item opens and closes on its own, so a person can compare
// answers. The number of items open is read out beside it.
export const AccordionManyOpen = function AccordionManyOpen() {
  const [value, setValue] = useState<string[]>(["copy", "invite"]);

  return (
    <Section
      id="many-open"
      title="Many open"
      text="With multiple, each item opens and closes on its own, so answers can be read side by side."
      head={
        <Readout label="Items open" className="mt-7">
          {inWords(value.length)} of {inWords(questions.length).toLowerCase()}
        </Readout>
      }>
      <Accordion multiple value={value} onValueChange={setValue}>
        <AccordionQuestions sectionId="many-open" />
      </Accordion>
    </Section>
  );
};
