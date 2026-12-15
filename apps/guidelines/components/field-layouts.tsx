import { Check } from "@pcx.agency/design-system/components/check";
import { Field } from "@pcx.agency/design-system/components/field";
import type { LayoutForField } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";
import { Switch } from "@pcx.agency/design-system/components/switch";
import { measuresForField } from "@pcx.agency/design-system/measures/field";
import type { ReactNode } from "react";

import { layoutsForField } from "./field-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { name, updates, settings } = projectStory;
const [live] = updates.choices.slice(-1);
const [summary] = settings;

// The measure of each layout, read from the part. It ends the sentence of the description.
const measures: Record<LayoutForField, string> = {
  "stacked": `with ${measuresForField.gaps.stacked} pixels between the parts.`,
  "inline": `with ${measuresForField.gaps.inline} pixels between the two.`,
  "inline-end": `with ${measuresForField.gaps.inline} pixels at the least between the two.`,
};

// A field in each layout, with the control that layout is for.
const samples: Record<LayoutForField, ReactNode> = {
  "stacked": (
    <Field label={name.label} description={name.description}>
      <Input name="layout-name" defaultValue={name.value} />
    </Field>
  ),
  "inline": (
    <Field label={live?.label} description={live?.description} layout="inline">
      <Check name="layout-live" defaultChecked />
    </Field>
  ),
  "inline-end": (
    <Field label={summary?.label} layout="inline-end">
      <Switch name="layout-summary" defaultChecked />
    </Field>
  ),
};

export const LayoutsForField = function LayoutsForField() {
  return (
    <Section
      id="layouts"
      title="Layouts"
      text="The control stands under its label, at its start, or at the end of its row. The kind of control sets which: a field to type in, a check box or a radio, or a switch.">
      <ul className="dash-between">
        {layoutsForField.map((layout) => (
          <Row
            key={layout.key}
            width="field-large"
            name={layout.name}
            description={`${layout.description} ${measures[layout.key]}`}
            code={`layout="${layout.key}"`}>
            <div className="w-full">{samples[layout.key]}</div>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
