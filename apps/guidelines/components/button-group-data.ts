// What the Button group pages say about the group. The classes themselves live with the part,
// in the design system, and every number comes from its measures, so none is typed twice.

import { buttonGroupMeasures as measures } from "@pcx-agency/design-system/measures/button-group";

import { buttonSizes } from "./button-data";

// What each size is for, said for a group: it stands where a button of its size would.
const groupUses: Record<(typeof buttonSizes)[number]["key"], string> = {
  small: "In a toolbar or a table, where several groups share a tight row.",
  default: "The size for every other place, such as the head of a project.",
  large: "Beside the one large action at the top of a page.",
};

export const buttonGroupSizes = buttonSizes.map((size) => ({
  ...size,
  height: measures.heights[size.key],
  description: groupUses[size.key],
}));
