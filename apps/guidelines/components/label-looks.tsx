import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";

import { CopyButton } from "./copy-button";
import { factsForLabel } from "./label-data";
import { projectStory } from "./project-story";
import { Section, Subheading } from "./section";

// The label by itself, then with its control, then dimmed. The label that stands inside
// something disabled dims with it, so the pair reads as one.
export const LooksForLabel = function LooksForLabel() {
  return (
    <Section
      id="looks"
      title="Looks"
      text="Small, semi-bold text in the ink. It names a control, and it can't be selected, so a press never starts a selection.">
      <ul className="grid grid-cols-3 gap-x-6 gap-y-8 max-narrow:grid-cols-1">
        {factsForLabel.map((fact) => (
          <li key={fact.key} className="dash-top pt-5">
            <h3 className="text-heading text-ink">{fact.name}</h3>
            <p className="mt-1 text-small text-muted-ink">{fact.detail}</p>
          </li>
        ))}
      </ul>
      <Subheading>With its control</Subheading>
      <p className="mt-1 max-w-[34em] text-small text-muted-ink">
        The label takes the ID of its control in for. Press the label, and the
        control takes the focus.
      </p>
      <div className="mt-6 grid max-w-md gap-2">
        <Label for="project-name">{projectStory.name.label}</Label>
        <Input id="project-name" defaultValue={projectStory.name.value} />
      </div>
      <div className="mt-3 flex">
        <CopyButton code='for="project-name"' align="start" />
      </div>
      <Subheading>When its control is disabled</Subheading>
      <p className="mt-1 max-w-[34em] text-small text-muted-ink">
        The label dims to half opacity and takes no press inside something that
        is disabled. The wrapper takes data-disabled, and the label follows it.
      </p>
      <div data-disabled="" className="mt-6 grid max-w-md gap-2">
        <Label for="label-disabled-input">{projectStory.name.label}</Label>
        <Input
          id="label-disabled-input"
          defaultValue={projectStory.name.value}
          disabled
        />
      </div>
      <div className="mt-3 flex">
        <CopyButton code="data-disabled" align="start" />
      </div>
    </Section>
  );
};
