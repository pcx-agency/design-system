import type { ReactNode } from "react";

import { Section, Subheading } from "./section";

type StateListsProps = {
  text: string;
  // The rows of the states, and of the statuses. Their names are fourth-level headings, under
  // the sub-heading of their list.
  states: ReactNode;
  statuses: ReactNode;
};

// The section of the states and the statuses of a part, in two lists: the states, what the
// part shows as a person uses it, then the statuses, what it shows when its answer is wrong,
// doubtful or right. Every part that has both shows them this way.
export const StateLists = function StateLists({
  text,
  states,
  statuses,
}: StateListsProps) {
  return (
    <Section id="states" title="States and statuses" text={text}>
      <Subheading>States</Subheading>
      <ul className="mt-6 dash-between">{states}</ul>
      <Subheading>Statuses</Subheading>
      <ul className="mt-6 dash-between">{statuses}</ul>
    </Section>
  );
};
