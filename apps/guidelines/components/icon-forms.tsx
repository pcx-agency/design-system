import type { ReactNode } from "react";

import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

export type IconForm = {
  key: string;
  name: string;
  description: string;
  // The part in this form, with its icon.
  specimen: ReactNode;
};

type IconFormsProps = {
  text: string;
  forms: readonly IconForm[];
};

// The section of the icons of a part, one cell for each form: the part, the name of the form
// and what it means. The pages of the button and the toggle use it, and give it their own parts.
export const IconForms = function IconForms({ text, forms }: IconFormsProps) {
  return (
    <Section id="icons" title="Icons" text={text} isFlush>
      <div className={`grow ${threeCells}`}>
        {forms.map((form, index) => (
          <article
            key={form.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex">{form.specimen}</div>
            <h3 className="mt-8 text-heading text-ink">{form.name}</h3>
            <p className="mt-1 text-reading text-pretty text-muted-ink">
              {form.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
};
