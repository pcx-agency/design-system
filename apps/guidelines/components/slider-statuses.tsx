import { Slider } from "@pcx-agency/design-system/components/slider";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { sliderStatuses, weeks, widestWeeks } from "./slider-data";
import { SliderReadout } from "./slider-readout";
import { StatusMessage } from "./status-message";

const { length } = projectStory;

// The statuses of the slider. A status is an error, and it never leans on color alone: the
// line, a mark and words carry it together. In the part, the message is drawn by the Field.
// Here it stands under the slider, as the Field puts it, so the status can be seen on its own.
// The value stands above the slider, as in every row of the values, so the message reads
// against it. The slider is a picture of the error: a thumb moved below the limit would leave
// the message wrong, so it takes no press, and only the message is read.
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
              isPicture
              belowControl={
                <StatusMessage id={messageId} status={status.key}>
                  {status.message}
                </StatusMessage>
              }>
              <div className="grid w-full gap-3">
                <SliderReadout
                  name={length.label}
                  value={weeks(length.value)}
                  widest={widestWeeks}
                />
                <Slider
                  defaultValue={length.value}
                  min={length.least}
                  max={length.most}
                  step={length.step}
                  accessibleNames={length.label}
                  aria-describedby={messageId}
                  aria-invalid
                />
              </div>
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
