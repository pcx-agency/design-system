import { Field } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";
import { measuresForField } from "@pcx.agency/design-system/measures/field";

import { ComponentStage } from "./component-stage";
import { anatomyPartsForField } from "./field-data";
import { projectStory } from "./project-story";
import { Section } from "./section";

const { name } = projectStory;

// The height of each part of the sample: one line of the label, the input, and one line each
// for the description and the message. The names beside the field stand at these heights.
const rowHeights = {
  label: "h-(--text-small--line-height)",
  control: "h-10",
  description: "h-(--text-small--line-height)",
  message: "h-(--text-small--line-height)",
} as const;

// One field with its four parts named beside it, and the prop that gives each one.
export const AnatomyForField = function AnatomyForField() {
  return (
    <Section
      id="anatomy"
      title="Anatomy"
      text={`Four parts in one column, ${measuresForField.gaps.stacked} pixels apart. The caller gives the words and the control, and the field ties them together.`}>
      <ComponentStage size="w-full">
        <div className="grid w-[32rem] max-w-full grid-cols-[minmax(0,20rem)_auto] items-start gap-x-6 gap-y-6 max-narrow:w-72 max-narrow:grid-cols-1">
          <Field
            label={name.label}
            description={name.description}
            status="error"
            message="Enter a name for the project.">
            <Input name="anatomy-name" placeholder={name.placeholder} />
          </Field>
          <ul className="flex flex-col gap-2" aria-hidden="true">
            {anatomyPartsForField.map((part) => (
              <li
                key={part.key}
                className={`flex items-center gap-3 ${rowHeights[part.key]} max-narrow:h-auto`}>
                <span className="w-8 border-t border-dashed border-frame-ink max-narrow:hidden" />
                <span className="text-small font-semi-bold text-ink">
                  {part.name}
                </span>
                <code className="text-code text-muted-ink">{part.code}</code>
              </li>
            ))}
          </ul>
        </div>
      </ComponentStage>
    </Section>
  );
};
