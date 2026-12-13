"use client";

import { typography } from "@pcx-agency/design-system/typography";
import { useState } from "react";

import { ChoiceStrip } from "./choice-strip";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { TypeStage } from "./type-stage";

// The weights the system uses. The display weight points at one of them, so it has no cell of
// its own.
const ownWeights = typography.weights.filter((weight) => weight.alias === null);

const displayWeight = typography.weights.find(
  (weight) => weight.key === "display",
);

const [sans] = typography.families;

const items = ownWeights.map((weight) => ({
  key: weight.key,
  figure: String(weight.value),
  name: weight.name,
  weight: weight.css,
}));

// The name of the family stands on the stage, in the weight that is chosen in the strip below it.
export const TypeWeights = function TypeWeights() {
  const [currentKey, setCurrentKey] = useState<string>(
    displayWeight?.alias ?? "",
  );
  const current =
    ownWeights.find((weight) => weight.key === currentKey) ?? ownWeights[0];

  if (current === undefined) {
    return null;
  }

  const isDisplay = current.key === displayWeight?.alias;

  return (
    <Section
      id="weights"
      title="Weights"
      text={`${inWords(ownWeights.length)} weights of one family. Thick for what comes first, medium for what is read at length.`}
      isFlush
      head={
        <div className="mt-7 grid gap-4 dash-top pt-6">
          <p
            className="text-[56px]/[56px] numeral text-ink"
            style={{ fontWeight: current.css }}>
            {current.value}
          </p>
          <div className="grid justify-items-start gap-1">
            <h3 className="text-heading text-ink">{current.name}</h3>
            {/* The key gives each utility its own button, so a copy result never moves to the
                next one. */}
            <CopyButton
              key={current.utility}
              code={current.utility}
              align="start"
            />
          </div>
          <p className="text-body text-pretty text-muted-ink">
            {current.description}
            {isDisplay ? " This is the display weight." : ""}
          </p>
        </div>
      }>
      <TypeStage
        height="h-[440px] max-tablet:h-[360px] max-phone:h-60"
        isTight
        specimen="text-[32cqi] leading-none tracking-[-0.06em] whitespace-nowrap"
        style={{ fontWeight: current.css }}>
        {sans?.stack[0]}
      </TypeStage>
      {/* One row: the system uses four weights. */}
      <ChoiceStrip
        label="Weights"
        columns={4}
        items={items}
        current={current.key}
        onChoose={setCurrentKey}
      />
    </Section>
  );
};
