"use client";

import {
  Trail,
  EllipsisForTrail,
  ItemForTrail,
  ListForTrail,
  PageForTrail,
  AnchorForTrail,
  SeparatorForTrail,
} from "@pcx.agency/design-system/components/trail";

import { stayOnPage } from "./sample-link";
import type { StepForTrail } from "./trail-data";

type ShownStepsProps = {
  steps: readonly StepForTrail[];
  // The name of the trail, which a screen reader says with the landmark.
  label?: string;
  // What a press on a link does besides staying on the page, where the example reads it out.
  onOpen?: (name: string) => void;
};

// A trail drawn from its steps, as every example of this page does: a link for each step with
// an address, an ellipsis for a gap, and the current page last. A press on a link keeps the
// person where they are, so an example never leaves the page.
export const ShownSteps = function ShownSteps({
  steps,
  label,
  onOpen,
}: ShownStepsProps) {
  return (
    <Trail label={label}>
      <ListForTrail>
        {steps.map((step, index) => (
          <ItemForTrail key={step.name}>
            {step.isGap ? (
              <EllipsisForTrail label={step.name} />
            ) : step.href === undefined ? (
              <PageForTrail>{step.name}</PageForTrail>
            ) : (
              <AnchorForTrail
                href={step.href}
                onClick={(event) => {
                  stayOnPage(event);
                  onOpen?.(step.name);
                }}>
                {step.name}
              </AnchorForTrail>
            )}
            {index === steps.length - 1 ? null : <SeparatorForTrail />}
          </ItemForTrail>
        ))}
      </ListForTrail>
    </Trail>
  );
};
