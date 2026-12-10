import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@pcx-agency/design-system/components/accordion";

import { questions } from "./accordion-data";

type AccordionQuestionsProps = {
  // The ID of the section the list stands in.
  sectionId: string;
  // The level of the heading of each question: one below the heading the list stands under.
  headingLevel?: 3 | 4;
};

// The items of the questions, as the examples with a full list show them. Each answer is a
// region, named by its question. The page shows the same questions in three sections, so the
// region takes the title of its section after the question: no two regions of the page share a
// name.
export const AccordionQuestions = function AccordionQuestions({
  sectionId,
  headingLevel = 3,
}: AccordionQuestionsProps) {
  return questions.map((entry) => {
    const triggerId = `${sectionId}-${entry.value}`;
    return (
      <AccordionItem key={entry.value} value={entry.value}>
        <AccordionTrigger id={triggerId} headingLevel={headingLevel}>
          {entry.question}
        </AccordionTrigger>
        <AccordionContent aria-labelledby={`${triggerId} ${sectionId}-title`}>
          {entry.answer}
        </AccordionContent>
      </AccordionItem>
    );
  });
};
