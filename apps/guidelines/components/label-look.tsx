import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";

import { factsForLabel } from "./label-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

// The label by itself, then with its control, then dimmed. The label that stands inside
// something disabled dims with it, so the pair reads as one.
export const AppearanceForLabel = function AppearanceForLabel() {
  return (
    <Section
      id="look"
      title="Look"
      text="Small, semi-bold text in the ink. It names a control, and it can't be selected, so a press never starts a selection.">
      <ul className="grid grid-cols-3 gap-x-6 gap-y-8 max-narrow:grid-cols-1">
        {factsForLabel.map((fact) => (
          <li key={fact.key} className="dash-top pt-5">
            <h3 className="text-heading text-ink">{fact.name}</h3>
            <p className="mt-1 text-body text-pretty text-muted-ink">
              {fact.detail}
            </p>
          </li>
        ))}
      </ul>
      <ul className="mt-14 border-t border-line dash-between pt-10">
        <Row
          width="field-large"
          name="With its control"
          description="The label points to its control by ID, with for. A press on the label gives the control the focus."
          code='for="project-name"'>
          <div className="grid w-full gap-2">
            <Label for="project-name">{projectStory.name.label}</Label>
            <Input id="project-name" defaultValue={projectStory.name.value} />
          </div>
        </Row>
        <Row
          width="field-large"
          name="Inside something disabled"
          description="The label turns half as strong and takes no press inside something that is disabled. The wrapper takes data-disabled, and the label follows it."
          code="data-disabled">
          <div data-disabled="" className="grid w-full gap-2">
            <Label for="label-disabled-input">{projectStory.name.label}</Label>
            <Input
              id="label-disabled-input"
              defaultValue={projectStory.name.value}
              disabled
            />
          </div>
        </Row>
      </ul>
    </Section>
  );
};
