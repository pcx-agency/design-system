import { Switch } from "@pcx.agency/design-system/components/switch";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { StateLists } from "./state-lists";
import { StatusMessage } from "./status-message";
import { statesForSwitch, statusesForSwitch } from "./switch-data";

// The states and the statuses of the switch. A state is off, on, focus or disabled.
// A status is an error, and it never leans on color alone: the line, a mark and words carry it
// together. In the part, the message is drawn by the Field. Here it stands under the
// description, so the status can be seen on its own. Each row is the shared row of a list,
// in the column that fits two switches side by side, so the error shows off and on on one line,
// as the check box and the radio group show theirs, and every row of both lists keeps it.
export const StatesForSwitch = function StatesForSwitch() {
  return (
    <StateLists
      text="What the switch shows when it is off and on, with the focus and when it can't be pressed, and what it shows when its setting is wrong."
      states={statesForSwitch.map((state) => (
        <Row
          key={state.key}
          width="medium"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture>
          <Switch
            tabIndex={-1}
            defaultChecked={state.isOn}
            disabled={state.isDisabled}
            className={`pointer-events-none ${state.held}`}
          />
        </Row>
      ))}
      statuses={statusesForSwitch.map((status) => {
        const messageId = `switch-status-${status.key}`;
        return (
          <Row
            key={status.key}
            width="medium"
            level={4}
            name={status.name}
            description={status.description}
            code={status.code}
            belowDescription={
              <StatusMessage id={messageId} status="error">
                {status.message}
              </StatusMessage>
            }>
            <Switch
              aria-label={projectStory.settings[0].label}
              aria-describedby={messageId}
              aria-invalid
            />
            <Switch
              aria-label={projectStory.settings[1].label}
              aria-describedby={messageId}
              aria-invalid
              defaultChecked
            />
          </Row>
        );
      })}
    />
  );
};
