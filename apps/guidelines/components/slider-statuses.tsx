import { Slider } from "@pcx-agency/design-system/components/slider";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { sliderStatuses } from "./slider-data";
import { StatusMessage } from "./status-message";

const { length } = projectStory;

// The statuses of the slider. A status is an error, and it never leans on color alone: the
// line, a mark and words carry it together. In the part, the message is drawn by the Field.
// Here it stands under the slider, as the Field puts it, so the status can be seen on its own.
export const SliderStatuses = function SliderStatuses() {
  return (
    <Section
      id="statuses"
      title="Statuses"
      text="What the slider shows when its value is wrong. A status carries a color, a mark and words together.">
      <ul className="dash-between">
        {sliderStatuses.map((status) => {
          const messageId = `slider-status-${status.key}`;
          return (
            <Row
              key={status.key}
              width="field-large"
              name={status.name}
              description={status.description}
              code={status.code}
              belowControl={
                <StatusMessage id={messageId} status={status.key}>
                  {status.message}
                </StatusMessage>
              }>
              <Slider
                defaultValue={length.value}
                min={length.least}
                max={length.most}
                step={length.step}
                accessibleNames={length.label}
                aria-describedby={messageId}
                aria-invalid
              />
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
