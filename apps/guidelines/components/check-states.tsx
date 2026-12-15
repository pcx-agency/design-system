import { Check } from "@pcx.agency/design-system/components/check";

import { statesForCheck, statusesForCheck } from "./check-data";
import { projectStory } from "./project-story";
import { StateLists } from "./state-lists";
import { StateRow } from "./state-row";

// The states and the statuses of the box. A state is off, on, indeterminate, focus or disabled.
// A status is an error, and it never leans on color alone: the line, a mark and words carry it
// together. In the part, the message is drawn by the Field. Here it stands under the box, so the
// status can be seen on its own. Each row is the shared row of a state, which centers the box on
// the first line of its name.
export const StatesForCheck = function StatesForCheck() {
  return (
    <StateLists
      text="What the box shows when it is off and on, indeterminate, with the focus and when it can't be pressed, and what it shows when its answer is wrong."
      states={statesForCheck.map((state) => (
        <StateRow
          key={state.key}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture>
          <Check
            tabIndex={-1}
            defaultChecked={state.isChecked}
            indeterminate={state.isIndeterminate}
            disabled={state.isDisabled}
            className={`pointer-events-none ${state.held}`}
          />
        </StateRow>
      ))}
      statuses={statusesForCheck.map((status) => {
        const messageId = `check-status-${status.key}`;
        return (
          <StateRow
            key={status.key}
            name={status.name}
            description={status.description}
            code={status.code}
            message={{ id: messageId, text: status.message }}>
            <Check
              aria-label={projectStory.updates.choices[0].label}
              aria-describedby={messageId}
              aria-invalid
            />
            <Check
              aria-label={projectStory.updates.choices[1].label}
              aria-describedby={messageId}
              aria-invalid
              defaultChecked
            />
          </StateRow>
        );
      })}
    />
  );
};
