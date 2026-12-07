// What the separator page says about the separator. The classes themselves live with the
// separator, in the design system.

import type { SeparatorProps } from "@pcx-agency/design-system/components/separator";

export type SeparatorLook = {
  key: NonNullable<SeparatorProps["variant"]>;
  name: string;
  // The role the line takes.
  role: string;
  description: string;
};

export const separatorLooks: readonly SeparatorLook[] = [
  {
    key: "line",
    name: "Line",
    role: "line",
    description: "A solid hairline, between the items of a list.",
  },
  {
    key: "strong",
    name: "Strong",
    role: "strong-line",
    description: "A solid hairline that stands out, between two blocks.",
  },
  {
    key: "dash",
    name: "Dash",
    role: "strong-line",
    description:
      "A dashed hairline in the strong line. It reads lighter, because half of it is air.",
  },
];

// The weight of a hairline, in pixels, as the line token sets it.
export const hairlineWeight = 1;

// The length of a dash, in pixels, as the line token sets it.
export const segmentSpan = 6;
