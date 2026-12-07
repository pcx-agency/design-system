// What the Multi-line input page says about the multi-line input. It takes the look of the input, so its
// colors and its line are the input's. The starting heights are read from the measures of the
// part, and never typed twice.

import { multiLineInputMeasures } from "@pcx-agency/design-system/measures/multi-line-input";

import { buttonSizes } from "./button-data";
import { inputStatuses } from "./input-data";

export const multiLineInputSizes = buttonSizes.map((size) => ({
  ...size,
  startsAt: multiLineInputMeasures.startingHeights[size.key],
}));

export const multiLineInputStatuses = inputStatuses;
