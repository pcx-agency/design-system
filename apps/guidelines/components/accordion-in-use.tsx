"use client";

import { Accordion } from "@pcx.agency/design-system/components/accordion";
import { useState } from "react";

import { questions } from "./accordion-data";
import { AccordionQuestions } from "./accordion-items";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The help screen of a project tool: a head with its name and the count of questions, then the
// questions across the full width. The screen has a heading of the third level, so every
// question is a heading of the fourth, and every answer is in the HTML. The question opened last
// is read out beside the screen.
export const AccordionInUse = function AccordionInUse() {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The help screen of a project tool. Each question is a heading one level below the heading of the screen, and each answer stays in the page."
      head={
        <Readout label="Last question opened" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title="Help with projects"
        text="Answers to what people ask most while they set up a project.">
        <span className="label whitespace-nowrap">
          {inWords(questions.length)} questions
        </span>
      </ScreenHead>
      <Accordion
        className="dash-top"
        onValueChange={(value) => {
          const opened = questions.find((entry) => entry.value === value[0]);
          if (opened !== undefined) {
            setLast(opened.question);
          }
        }}>
        <AccordionQuestions sectionId="in-use" headingLevel={4} />
      </Accordion>
    </Section>
  );
};
