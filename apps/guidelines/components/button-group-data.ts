// What the Button group pages say about the group. The classes themselves live with the part,
// in the design system, and every number comes from its measures, so none is typed twice.

import { buttonGroupMeasures as measures } from "@pcx-agency/design-system/measures/button-group";

import { buttonSizes } from "./button-data";

export const buttonGroupSizes = buttonSizes.map((size) => ({
  ...size,
  height: measures.heights[size.key],
}));
