"use client";

import { Slider } from "@pcx-agency/design-system/components/slider";
import { sliderMeasures } from "@pcx-agency/design-system/measures/slider";
import { useEffect, useRef, useState } from "react";

import { inWords } from "./opening-facts";
import { Readouts } from "./readout";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";
import {
  roomForTrail as limits,
  longForTrail,
  pageForLongTrail as page,
} from "./trail-data";
import { ShownSteps } from "./trail-shown-steps";

// The name of the page, which repeats the last step of the trail.
const current = longForTrail.at(-1)?.name ?? "";

// Half of the thumb of the slider. The slider keeps its thumb inside its two ends, so the rail
// is this much longer at each end, and the middle of the thumb then stands on the edge of the
// room at every value.
const reach = sliderMeasures.thumb / 2;

// A trail of seven steps at the top of its page, in a room that a person makes narrower or
// wider, so the trail wraps as they watch. The body is flush. The page stands at the start,
// with the room a page keeps at its sides, and the hatch of the margin of this website takes
// what is left, up to the line of the block: the margin of the page itself seems to move in,
// which is what a narrower window does to a trail. The handle stands on a rail above the page,
// right over the edge of the room, so a person drags the edge itself, and nothing moves under
// the pointer when the page gets taller. The hatch is never narrower than the room at the side
// of the page, so the handle stays inside the block. The room and the count of lines of the
// trail are read out beside the figure.
export const LongForTrail = function LongForTrail() {
  const stage = useRef<HTMLDivElement>(null);
  const padded = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<number>(limits.first);
  // The widest room the block has, in whole steps. A phone has less than the most.
  const [widest, setWidest] = useState<number>(limits.most);
  const [lines, setLines] = useState(3);
  const shown = Math.min(room, widest);

  useEffect(() => {
    const stageNode = stage.current;
    const roomNode = padded.current;
    const list = box.current?.querySelector("ol");
    if (!stageNode || !roomNode || !list) {
      return undefined;
    }
    const measure = function measure() {
      const side = Number.parseFloat(getComputedStyle(roomNode).paddingLeft);
      const free = stageNode.clientWidth - 3 * side;
      const steps = Math.floor(free / limits.step) * limits.step;
      setWidest(Math.max(limits.least, Math.min(limits.most, steps)));
      // A line is every step of the trail that stands at one height.
      const tops = new Set(
        [...list.children].map((item) => (item as HTMLElement).offsetTop),
      );
      setLines(tops.size);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stageNode);
    observer.observe(list);
    return function stop() {
      observer.disconnect();
    };
  }, []);

  return (
    <Section
      id="long"
      title="Long trail"
      text="A trail that is longer than its room wraps onto a new line between its steps, and never inside the name of a step. It never scrolls the page sideways."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: "Room", value: `${shown} pixels`, isSilent: true },
            { label: "Lines", value: inWords(lines) },
          ]}
        />
      }
      isFlush>
      <div className="border-b border-line px-frame-padding py-6">
        {/* The words take two short lines, so they end well before the start of the rail on a
            phone too, and the rail stands in the middle of their height. */}
        <div className="relative h-10">
          <p className="max-w-36 text-small/5 text-muted-ink">
            Drag the handle to change the room.
          </p>
          <Slider<number>
            className="absolute top-2.5"
            style={{
              left: `calc(var(--frame-padding) + ${limits.least - reach}px)`,
              width: widest - limits.least + 2 * reach,
            }}
            min={limits.least}
            max={widest}
            step={limits.step}
            value={shown}
            onValueChange={setRoom}
            accessibleNames="Room of the trail, in pixels"
          />
        </div>
      </div>
      <div ref={stage} className="flex flex-1 overflow-clip">
        <div
          ref={padded}
          className="min-w-0 px-frame-padding py-14 max-tablet:py-9">
          <div ref={box} className="max-w-full" style={{ width: shown }}>
            <div className="mb-6">
              <ShownSteps steps={longForTrail} label="Headline, in a room" />
            </div>
            <ScreenHead title={current} text={page.line} />
            <Facts items={page.facts} hasLineAbove />
          </div>
        </div>
        <div
          className="min-w-0 flex-1 border-l border-line hatch"
          aria-hidden="true"
        />
      </div>
    </Section>
  );
};
