import { Field } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";

import { statusesForField } from "./field-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { name } = projectStory;

// The three statuses, and a field with only a description. Each one is a live field.
export const StatusesForField = function StatusesForField() {
  return (
    <Section
      id="statuses"
      title="Statuses"
      text="A status is set with status and message on the field. It never leans on color alone: the line, a mark and words carry it together.">
      <ul className="dash-between">
        {statusesForField.map((status) => (
          <Row
            key={status.key}
            width="field"
            name={status.name}
            description={status.description}
            code={status.code}>
            <div className="w-full">
              <Field
                label={name.label}
                description={name.description}
                status={status.key === "description" ? undefined : status.key}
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
