import { Toggle } from "@pcx-agency/design-system/components/toggle";
import { Bell, Star } from "lucide-react";
import type { ReactNode } from "react";

import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

type Form = {
  key: string;
  name: string;
  description: string;
  specimen: ReactNode;
};

// The icons only decorate here, so assistive technology skips them. The toggle with only an
// icon carries a name of its own. An icon beside text says where it stands, so the toggle
// takes one unit of space off the padding on that side.
const forms: readonly Form[] = [
  {
    key: "first",
    name: "Icon first",
    description:
      "The icon stands before the text, with less padding on its side.",
    specimen: (
      <Toggle variant="outline" defaultPressed>
        <Bell data-icon="inline-start" aria-hidden="true" />
        Notify me
      </Toggle>
    ),
  },
  {
    key: "last",
    name: "Icon last",
    description:
      "The icon follows the text and marks what the toggle keeps. The padding on its side is smaller.",
    specimen: (
      <Toggle variant="outline">
        Save for later
        <Star data-icon="inline-end" aria-hidden="true" />
      </Toggle>
    ),
  },
  {
    key: "only",
    name: "Icon only",
    description:
      "A square toggle, from the icon sizes. It needs an aria-label, because nothing else names it.",
    specimen: (
      <Toggle size="icon" variant="outline" aria-label="Star" defaultPressed>
        <Star aria-hidden="true" />
      </Toggle>
    ),
  },
];

// The toggle with an icon, one cell for each form.
export const ToggleIcons = function ToggleIcons() {
  return (
    <Section
      id="icons"
      title="Icons"
      text="An icon beside the text, or alone. It grows with the size of its toggle."
      isFlush>
      <div className={`grow ${threeCells}`}>
        {forms.map((form, index) => (
          <article
            key={form.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex">{form.specimen}</div>
            <h3 className="mt-8 text-heading text-ink">{form.name}</h3>
            <p className="mt-1 text-body text-pretty text-muted-ink">
              {form.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
};
