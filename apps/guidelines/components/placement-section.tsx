"use client";

import { useState } from "react";
import type { ReactNode } from "react";

import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// One place a panel opens at, such as a side or an alignment: its key is the value of the
// attribute, and its name heads its row and is read out.
type Placement = {
  key: string;
  name: string;
  description: string;
};

type PlacementSectionProps<Choice extends Placement> = {
  id: string;
  title: string;
  text: string;
  // The label of the read-out, such as the side or the alignment.
  label: string;
  // The attribute of the part that each row sets, written in its code.
  attribute: "side" | "align";
  placements: readonly Choice[];
  // The part of one row, its panel held open at its place beside the words. Its trigger is live
  // and calls `onOpenChange` as it opens and closes, so the read-out names the place of the
  // last panel opened.
  children: (
    placement: Choice,
    onOpenChange: (isOpen: boolean) => void,
  ) => ReactNode;
};

// The section of the places a panel opens at beside its trigger, one row for each, with the
// panel held open at its place in the middle of the first column, as a panel is shown beside
// its words, and the place of the last panel opened read out beside the rows. The body is
// flush, so the rows stand in the middle of the height of the head. The pages of the hover
// card, the hint and the pop-up show their sides with this, and the pop-up its alignments too.
export const PlacementSection = function PlacementSection<
  Choice extends Placement,
>({
  id,
  title,
  text,
  label,
  attribute,
  placements,
  children,
}: PlacementSectionProps<Choice>) {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id={id}
      title={title}
      text={text}
      isFlush
      head={
        <Readout label={label} className="mt-7">
          {last}
        </Readout>
      }>
      {/* Where the block stacks, the rows keep as much room under them as over them. */}
      <ul className="flex grow flex-col justify-center dash-between px-frame-padding py-14 max-tablet:py-9">
        {placements.map((placement) => (
          <Row
            key={placement.key}
            width="panel"
            name={placement.name}
            description={placement.description}
            code={`${attribute}="${placement.key}"`}>
            {children(placement, (isOpen) => {
              if (isOpen) {
                setLast(placement.name);
              }
            })}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
