import { Field } from "@pcx-agency/design-system/components/field";
import { Input } from "@pcx-agency/design-system/components/input";

import { statusesForField } from "./field-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { name } = projectStory;

// The three statuses, and a field with only a hint. Each one is a live field.
export const StatusesForField = function StatusesForField() {
  return (
    <Section
      id="statuses"
      title="Statuses"
      text="Set with status and message. A status never leans on color alone: the line, a mark and words carry it together.">
      <ul className="dash-between">
        {statusesForField.map((status) => (
          <Row
            key={status.key}
            width="field"
            isTall
            name={status.name}
            description={status.description}
            code={status.code}>
            <div className="w-full">
              <Field
                label={name.label}
                hint={name.hint}
                status={status.key === "hint" ? undefined : status.key}
                message={status.message || undefined}>
                <Input
                  name={`status-${status.key}`}
                  defaultValue={status.value}
                  placeholder={name.placeholder}
                />
              </Field>
            </div>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
