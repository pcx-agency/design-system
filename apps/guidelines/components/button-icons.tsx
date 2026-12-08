import { Button } from "@pcx-agency/design-system/components/button";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

type Form = {
  key: string;
  name: string;
  description: string;
  specimen: ReactNode;
};

// The icons only decorate here, so assistive technology skips them. The button with only an
// icon carries a name of its own. An icon beside text says where it stands, so the button
// takes one unit of space off the padding on that side.
const forms: readonly Form[] = [
  {
    key: "first",
    name: "Icon first",
    description:
      "The icon stands before the text, with less padding on its side.",
    specimen: (
      <Button>
        <Plus data-icon="inline-start" aria-hidden="true" />
        New project
      </Button>
    ),
  },
  {
    key: "last",
    name: "Icon last",
    description:
      "The icon follows the text and points on to what comes next. The padding on its side is smaller.",
    specimen: (
      <Button>
        See the work
        <ArrowRight data-icon="inline-end" aria-hidden="true" />
      </Button>
    ),
  },
  {
    key: "only",
    name: "Icon only",
    description:
      "A square button, from the icon sizes. It carries a name for assistive technology.",
    specimen: (
      <Button size="icon" aria-label="Add">
        <Plus aria-hidden="true" />
      </Button>
    ),
  },
];

// The button with an icon, one cell for each form.
export const ButtonIcons = function ButtonIcons() {
  return (
    <Section
      id="icons"
      title="Icons"
      text="An icon beside the text, or alone. It grows with the size of its button."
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
