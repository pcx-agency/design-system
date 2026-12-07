import { Toggle } from "@pcx-agency/design-system/components/toggle";
import { Bell, Star } from "lucide-react";
import type { ReactNode } from "react";

import { bordersBetween, cell } from "./button-sizes";
import { Section } from "./section";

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
      "The icon stands after the text, with less padding on its side.",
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
      <div className="grid grow grid-cols-3 max-narrow:grid-cols-1">
        {forms.map((form, index) => (
          <article
            key={form.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex">{form.specimen}</div>
            <h3 className="mt-8 text-heading text-ink">{form.name}</h3>
            <p className="mt-2 text-small text-muted-ink">{form.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};
