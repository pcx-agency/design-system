import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@pcx-agency/design-system/components/accordion";
import { accordionMeasures as measures } from "@pcx-agency/design-system/measures/accordion";

import { accordionStates, firstQuestion } from "./accordion-data";
import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Section } from "./section";

// The held look of a state that the pointer or the keyboard would set. The hover is held with a
// class that sets what the pointer sets: only the chevron changes. The focus is the outline of
// every part, drawn inside the row by the inset the trigger sets for its own focus.
const classesForHeld: Record<string, string> = {
  focus: focusHeld,
  hover: "[&_svg]:text-ink",
};

// The states of an item: closed, open, hover, focus and disabled. Each row is a picture of an
// accordion of one item, so the row takes it out of the page: no press, no focus, and no
// heading a screen reader meets. Its heading stands one level under the h2 of the section, as
// the eye reads it, so it keeps the default third level.
export const AccordionStates = function AccordionStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What an item shows as a person moves to it, points at it and opens it.">
      <ul className="dash-between">
        {accordionStates.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture>
            <Accordion
              defaultValue={state.key === "open" ? [firstQuestion.value] : []}
              className="w-full">
              <AccordionItem
                value={firstQuestion.value}
                disabled={state.key === "disabled"}>
                <AccordionTrigger
                  className={classesForHeld[state.key] ?? ""}
                  style={
                    state.key === "focus"
                      ? { outlineOffset: -measures.focusInset }
                      : undefined
                  }>
                  {firstQuestion.question}
                </AccordionTrigger>
                <AccordionContent>{firstQuestion.answer}</AccordionContent>
              </AccordionItem>
            </Accordion>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
