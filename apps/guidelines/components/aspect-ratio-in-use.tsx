"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";
import { useState } from "react";

import {
  picturePages,
  pictureSize,
  pictureWords,
  ratioKinds,
  ratioNumbers,
} from "./aspect-ratio-data";
import type { RatioKey } from "./aspect-ratio-data";
import { RatioPicture } from "./aspect-ratio-specimen";
import { coverColorAt } from "./cover";
import { storyProjects } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";

const { studio } = storyProjects;

// The pictures of the pages of the project in a small tool: one picture for each page, all in
// one shape. The group at the end of the head chooses the shape, and every picture takes it at
// once, because each stands in a box that holds the ratio. Four pictures stand side by side,
// and two below the phone width. The facts under them say the shape and the size a picture is
// saved at, and the read-out says what was chosen last.
export const AspectRatioInUse = function AspectRatioInUse() {
  const [shape, setShape] = useState<RatioKey>("wide");
  const [last, setLast] = useState<string>(readoutWords.none);

  const choose = function choose(next: RatioKey) {
    setShape(next);
    setLast(pictureWords.chosen(ratioNumbers(next)));
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The pictures of a project in one shape. Choose a shape, and every picture takes it at once, at every width of the column."
      head={
        <Readout label="Last action" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title={pictureWords.title}
        text={`One picture for each page of the ${studio.name}.`}>
        <ToggleGroup<RatioKey>
          value={[shape]}
          onValueChange={(next) => {
            const [first] = next;
            // A second press on the shape that is on would leave none: the shape stays.
            if (first) {
              choose(first);
            }
          }}
          aria-label={pictureWords.label}>
          {ratioKinds.map((kind) => (
            <ToggleGroupItem
              key={kind.key}
              value={kind.key}
              aria-label={`${kind.name}, ${ratioNumbers(kind.key)}`}>
              {ratioNumbers(kind.key)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </ScreenHead>
      <ul
        aria-label={pictureWords.list}
        className="grid grid-cols-2 items-start gap-4 phone:grid-cols-4">
        {picturePages.map((page, index) => (
          <li key={page}>
            <RatioPicture kind={shape} color={coverColorAt(index)}>
              <span className="text-heading">{page}</span>
            </RatioPicture>
          </li>
        ))}
      </ul>
      <Facts
        className="mt-8"
        hasLineAbove
        items={[
          { term: pictureWords.facts.shape, value: ratioNumbers(shape) },
          { term: pictureWords.facts.size, value: pictureSize(shape) },
          { term: pictureWords.facts.pages, value: picturePages.join(", ") },
        ]}
      />
    </Section>
  );
};
