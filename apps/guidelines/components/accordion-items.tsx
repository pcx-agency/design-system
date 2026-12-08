import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@pcx-agency/design-system/components/accordion";

import { questions } from "./accordion-data";

type AccordionQuestionsProps = {
  // The level of the heading of each question: one below the heading the list stands under.
  headingLevel?: 3 | 4;
};

// The four items of the questions, as the examples with a full list show them.
export const AccordionQuestions = function AccordionQuestions({
  headingLevel = 3,
}: AccordionQuestionsProps) {
  return questions.map((entry) => (
    <AccordionItem key={entry.value} value={entry.value}>
      <AccordionTrigger headingLevel={headingLevel}>
        {entry.question}
      </AccordionTrigger>
      <AccordionContent>{entry.answer}</AccordionContent>
    </AccordionItem>
  ));
};
