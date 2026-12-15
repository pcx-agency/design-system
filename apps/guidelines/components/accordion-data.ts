// What the Accordion pages say about the accordion. The classes live with the part, and every
// number comes from its measures. The questions and answers are those of a project tool, written
// as structure: sample words, not the words of PCX.

import { accordionMeasures as measures } from "@pcx.agency/design-system/measures/accordion";

export type AccordionQuestion = {
  value: string;
  question: string;
  answer: string;
};

// The questions of the examples, with the answer under each.
export const questions: readonly AccordionQuestion[] = [
  {
    value: "copy",
    question: "Can I make a copy of a project?",
    answer:
      "Yes. Open the project, choose Duplicate project, and name the copy. It starts with the same pages.",
  },
  {
    value: "visibility",
    question: "Who can see my project?",
    answer:
      "Only you, until you share it. You can share it with your team, or with anyone who has the link.",
  },
  {
    value: "invite",
    question: "How do I invite my team?",
    answer:
      "Copy the invite link of the project and send it. Everyone who opens it can join.",
  },
  {
    value: "archive",
    question: "Can I archive a project?",
    answer:
      "Yes. An archived project leaves the list and stays safe, and you can bring it back at any time.",
  },
  {
    value: "archived",
    question: "Where do I find an archived project?",
    answer:
      "In the list of projects, under Archived. Open the project there, and choose Restore project to bring it back.",
  },
];

// The first question, which the examples of one item use.
export const firstQuestion = questions[0] ?? {
  value: "",
  question: "",
  answer: "",
};

const ordinals = {
  2: "second",
  3: "third",
  4: "fourth",
  5: "fifth",
  6: "sixth",
} as const;

// The level of the heading of an item, in words, as the measures hold it: "third".
export const headingOrdinal = ordinals[measures.level];

export type AccordionState = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The states of an item, in the order of the page.
export const accordionStates: readonly AccordionState[] = [
  {
    key: "closed",
    name: "Closed",
    description:
      "The chevron points down, and the answer has no height. Its words stay in the HTML.",
    code: "defaultValue={[]}",
  },
  {
    key: "open",
    name: "Open",
    description:
      "The chevron points up and takes the ink, and the answer takes the height of its words.",
    code: `defaultValue={["${firstQuestion.value}"]}`,
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "No fill appears under the pointer: the chevron takes the ink, and it is the only change.",
    code: "AccordionTrigger",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The trigger draws a rounded outline in the focus color inside the row, clear of its words.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The trigger is drawn half as strong and takes no press, and its answer keeps the state it had.",
    code: "disabled",
  },
];

// The answer of the figure: two full lines at the width of the figure, so the pair of items fits
// its stage with room to spare.
export const figureAnswer =
  "Yes. Open the project, choose Duplicate project and name the copy. It starts with the same pages.";
