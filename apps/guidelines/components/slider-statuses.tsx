import { Field } from "@pcx.agency/design-system/components/field";
import { Slider } from "@pcx.agency/design-system/components/slider";

import { projectStory } from "./project-story";
import { Row } from "./row";
import {
  sliderStates,
  sliderStatuses,
  weeks,
  widestWeeks,
} from "./slider-data";
import { SliderValue } from "./slider-readout";
import { StateLists } from "./state-lists";
import { StatusMessage } from "./status-message";

const { length } = projectStory;

// The states and the statuses of the slider. A state is rest, hover, focus or disabled, held in
// a picture so it shows without a pointer. A status is an error, and it never leans on color
// alone: the line, a mark and words carry it together. In the part, the message is drawn by the
// Field. Here it stands under the slider, as the Field puts it, so the status can be seen on
// its own. The value stands above the slider, as in every row of the values, so the message
// reads against it. The slider of the error is a picture: a thumb moved below the limit would
// leave the message wrong, so it takes no press, and only the message is read.
export const SliderStatuses = function SliderStatuses() {
  return (
    <StateLists
      text="What the slider shows at rest, under the pointer, from the keyboard and when it can't be used, and what it shows when its value is wrong."
      states={sliderStates.map((state) => (
        <Row
          key={state.key}
          width="field-large"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture>
          <Field
            label={length.label}
            className="w-full"
            disabled={state.isDisabled}>
            <div className="grid gap-3">
              <SliderValue
                value={weeks(length.value)}
                widest={widestWeeks}
                align="start"
              />
              <Slider
                defaultValue={length.value}
                min={length.least}
                max={length.most}
                step={length.step}
                accessibleNames={length.label}
                disabled={state.isDisabled}
                className={`pointer-events-none ${state.held}`}
              />
            </div>
          </Field>
        </Row>
      ))}
      statuses={sliderStatuses.map((status) => {
        const messageId = `slider-status-${status.key}`;
        return (
          <Row
            key={status.key}
            width="field-large"
            level={4}
            name={status.name}
            description={status.description}
            code={status.code}
            isPicture
            belowControl={
              <StatusMessage id={messageId} status={status.key}>
                {status.message}
              </StatusMessage>
            }>
            <Field label={length.label} className="w-full">
              <div className="grid gap-3">
                <SliderValue
                  value={weeks(length.value)}
                  widest={widestWeeks}
                  align="start"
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
            </Field>
          </Row>
        );
      })}
    />
  );
};
