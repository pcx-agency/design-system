"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { layout } from "@pcx.agency/design-system/layout";
import { useState } from "react";

import { ChoiceStrip } from "./choice-strip";
import { CopyButton } from "./copy-button";
import { MeasureEdge } from "./measure-edge";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { StagePoints } from "./stage-points";

type Space = (typeof layout.spaces)[number];

const unitsOf = function unitsOf(space: Space): string {
  return `${inWords(space.units)} ${space.units === 1 ? "unit" : "units"}`;
};

const items = layout.spaces.map((space) => ({
  key: space.key,
  figure: space.gap,
  name: `${space.pixels}px`,
}));

// Two buttons of the package stand in a row in the middle of the stage, with the step that is
// chosen in the strip between them, at its real size, as the room between two controls. A
// dashed line marks each edge of the space. The buttons are a picture: they take no focus.
export const SpaceSteps = function SpaceSteps() {
  const [currentKey, setCurrentKey] = useState<string>("32");
  const current =
    layout.spaces.find((space) => space.key === currentKey) ?? layout.spaces[0];

  return (
    <Section
      id="spacing"
      title="Spacing"
      text={`${inWords(layout.spaces.length)} steps of space, each a multiple of ${inWords(layout.unit).toLowerCase()} pixels. Every step is a spacing utility of Tailwind CSS.`}
      isFlush
      head={
        <div className="mt-7 grid gap-4 dash-top pt-6">
          <p className="flex items-baseline gap-2.5">
            <span className="text-[56px]/[56px] font-display numeral text-ink">
              {current.pixels}
            </span>
            <span className="label">Pixels</span>
          </p>
          <div className="grid justify-items-start gap-1">
            <h3 className="text-heading text-ink">{unitsOf(current)}</h3>
            {/* The key gives each utility its own button, so a copy result never moves to the
                next one. */}
            <CopyButton key={current.gap} code={current.gap} align="start" />
          </div>
          <p className="text-reading text-pretty text-muted-ink">
            {current.description}
          </p>
        </div>
      }>
      <div className="relative flex min-h-[280px] grow items-center justify-center overflow-clip px-frame-padding max-tablet:min-h-[240px]">
        <div
          className="guides relative flex items-stretch"
          role="img"
          aria-label={`Two buttons with ${current.pixels} pixels between them.`}>
          <div className="flex" inert aria-hidden="true">
            <Button variant="outline">Cancel</Button>
          </div>
          <i
            className="relative block flex-none hatch-highlight transition-[width] duration-motion"
            style={{ width: current.pixels }}>
            <MeasureEdge side="left" />
            <MeasureEdge side="right" />
          </i>
          <div className="flex" inert aria-hidden="true">
            <Button>Save</Button>
          </div>
          <StagePoints />
        </div>
      </div>
      <ChoiceStrip
        label="Steps of space"
        figureStyle="code"
        keepsEdge
        items={items}
        current={current.key}
        onChoose={setCurrentKey}
      />
    </Section>
  );
};
