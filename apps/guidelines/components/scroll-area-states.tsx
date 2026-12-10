"use client";

import { AreaForScroll } from "@pcx-agency/design-system/components/scroll-area";
import { useEffect, useRef } from "react";

import { Row } from "./row";
import { ChangesForScroll } from "./scroll-area-changes";
import { changesForScroll, statesForScroll } from "./scroll-area-data";
import type { StateForScroll } from "./scroll-area-data";
import { Section } from "./section";

// The classes that hold an area in its state, so it shows without a pointer or the keyboard.
// The thumb takes the ink, and the frame takes the line of the focus outline, which the part
// draws around the frame at the Button's own room, while its viewport has the focus.
const held: Record<StateForScroll["key"], string> = {
  rest: "",
  hover: "[&_[data-slot=scroll-area-thumb]]:bg-ink",
  dragged: "[&_[data-slot=scroll-area-thumb]]:bg-ink",
  focus: "outline-(length:--line-strong) outline-offset-focus",
};

type PropsForSpecimen = {
  state: StateForScroll;
};

// The change that stands at the top of the picture of the dragged thumb, in the middle of the
// list, so the thumb stands halfway down its track.
const middleRow = Math.floor(changesForScroll.length / 2) - 1;

// One area in a state. A picture of the dragged thumb stands halfway down its track, as a thumb
// does while a person drags it, so the picture scrolls its viewport there once it is drawn: to
// the change in the middle, whose words then stand where the first change stands at rest, so
// the edges of the window cut no word.
const Specimen = function Specimen({ state }: PropsForSpecimen) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.key !== "dragged") {
      return;
    }
    const viewport = box.current?.querySelector<HTMLElement>(
      "[data-slot=scroll-area-viewport]",
    );
    const rows = viewport?.querySelectorAll("li > span:first-child");
    const first = rows?.[0];
    const middle = rows?.[middleRow];
    if (viewport && first && middle) {
      viewport.scrollTop =
        middle.getBoundingClientRect().top - first.getBoundingClientRect().top;
    }
  }, [state.key]);

  return (
    <div ref={box} className="w-full">
      <AreaForScroll
        label={`Changes to the project, ${state.name.toLowerCase()}`}
        className={`h-52 w-full ${held[state.key]}`}>
        <ChangesForScroll changes={changesForScroll} />
      </AreaForScroll>
    </div>
  );
};

// What the area shows at rest, under the pointer, while its thumb is dragged and from the
// keyboard. The rest row is live. The other three are pictures, held in their state.
export const StatesForScroll = function StatesForScroll() {
  return (
    <Section
      id="states"
      title="States"
      text="What the area shows as a person uses it. Only the first row is alive: the others hold a state still, so it reads beside the area at rest.">
      <ul className="dash-between">
        {statesForScroll.map((state) => (
          <Row
            key={state.key}
            width="panel"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== "rest"}>
            <Specimen state={state} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
