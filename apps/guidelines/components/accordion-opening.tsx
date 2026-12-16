import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@pcx.agency/design-system/components/accordion";
import { accordionMeasures as measures } from "@pcx.agency/design-system/measures/accordion";
import { Fragment } from "react";

import { figureAnswer, headingOrdinal, questions } from "./accordion-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, trigger, motion } = measures;

const capitalized = function capitalized(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1);
};

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Trigger", detail: `${trigger.height}px` },
  { term: "Heading", detail: `${capitalized(headingOrdinal)} level` },
  { term: "Motion", detail: `${motion}ms` },
];

export const AccordionOpening = function AccordionOpening() {
  return (
    <Opening
      title="Accordion"
      lead={
        <Fragment>
          A list of questions that <Highlight>open to their answers</Highlight>.
          Each question is a real heading, and the words of a closed answer stay
          in the page.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The accordion, with one item open">
          {/* The figure is a picture: inert, so a screen reader passes its headings by. They
              stand one level under the h1 of the page, as the eye reads them. */}
          <div inert className="w-md max-w-full">
            <Accordion defaultValue={["copy"]}>
              {questions.slice(0, 2).map((entry) => (
                <AccordionItem key={entry.value} value={entry.value}>
                  <AccordionTrigger headingLevel={2}>
                    {entry.question}
                  </AccordionTrigger>
                  <AccordionContent>{figureAnswer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </PartFigure>
      }
    />
  );
};
