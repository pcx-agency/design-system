import { Accordion } from "@pcx-agency/design-system/components/accordion";

import { questions } from "./accordion-data";
import { AccordionQuestions } from "./accordion-items";
import { inWords } from "./opening-facts";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The help screen of a project tool: a head with its name and the count of questions, then the
// questions across the full width. The screen has a heading of the third level, so every
// question is a heading of the fourth, and every answer is in the HTML.
export const AccordionInUse = function AccordionInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="The help screen of a project tool. Each question is a heading one level below the heading of the screen, and each answer stays in the page.">
      <ScreenHead
        title="Help with projects"
        text="Answers to what people ask most while they set up a project.">
        <span className="label whitespace-nowrap">
          {inWords(questions.length)} questions
        </span>
      </ScreenHead>
      <Accordion className="dash-top">
        <AccordionQuestions headingLevel={4} />
      </Accordion>
    </Section>
  );
};
