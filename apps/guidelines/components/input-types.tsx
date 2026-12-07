import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";

import { inputTypes } from "./input-data";
import { Row } from "./row";
import { Section } from "./section";

// The input for each kind of text. The type says what is typed, so a phone shows the right
// keyboard, and a person never has to switch it by hand.
export const InputTypes = function InputTypes() {
  return (
    <Section
      id="types"
      title="Types"
      text="The type of the input says what is typed. A phone shows a keyboard to match, so name the type of every input.">
      <ul className="dash-between">
        {inputTypes.map((type) => {
          const id = `input-type-${type.key}`;
          return (
            <Row
              key={type.key}
              width="field-large"
              name={type.name}
              description={`On a phone: ${type.phone}`}
              code={`type="${type.key}"`}
              above={<Label for={id}>{type.label}</Label>}>
              <Input id={id} type={type.key} placeholder={type.placeholder} />
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
