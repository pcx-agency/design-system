import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx-agency/design-system/components/radio-group";

import { projectStory } from "./project-story";
import { radioGroupStates, radioGroupStatuses } from "./radio-group-data";
import { StateLists } from "./state-lists";
import { StateRow } from "./state-row";

// The states and the statuses of the circle. A state is off, on, focus or disabled, and each
// circle is held in its state, inside a group of its own. A status is an error, and it never
// leans on color alone: the line, a mark and words carry it together. ARIA has no
// aria-invalid on a radio, so the error is set on the group. In the part, the message is drawn
// by the Field. Here it stands under the group, so the status can be seen on its own. Each row
// is the shared row of a state, which centers the circle on the first line of its name. In the
// error, the two circles of the group stand side by side, off and then chosen, in the order
// of the check box and the switch, so both are on that line.
export const RadioGroupStates = function RadioGroupStates() {
  return (
    <StateLists
      text="What the circle shows when it is off and on, with the focus and when it can't be pressed, and what it shows when the choice is wrong."
      states={radioGroupStates.map((state) => (
        <StateRow
          key={state.key}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture>
          <RadioGroup
            defaultValue={state.isChosen ? "item" : ""}
            aria-label={state.name}>
            <RadioGroupItem
              value="item"
              tabIndex={-1}
              disabled={state.isDisabled}
              className={`pointer-events-none ${state.held}`}
            />
          </RadioGroup>
        </StateRow>
      ))}
      statuses={radioGroupStatuses.map((status) => {
        const messageId = `radio-group-status-${status.key}`;
        return (
          <StateRow
            key={status.key}
            name={status.name}
            description={status.description}
            code={status.code}
            message={{ id: messageId, text: status.message }}>
            <RadioGroup
              orientation="horizontal"
              aria-label={projectStory.access.label}
              aria-describedby={messageId}
              defaultValue={projectStory.access.choices[1].value}
              aria-invalid>
              <RadioGroupItem
                value={projectStory.access.choices[0].value}
                aria-label={projectStory.access.choices[0].label}
              />
              <RadioGroupItem
                value={projectStory.access.choices[1].value}
                aria-label={projectStory.access.choices[1].label}
              />
            </RadioGroup>
          </StateRow>
        );
      })}
    />
  );
};
