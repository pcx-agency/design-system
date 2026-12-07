import { Switch } from "@pcx-agency/design-system/components/switch";

import { projectStory } from "./project-story";
import { StateLists } from "./state-lists";
import { StateRow } from "./state-row";
import { statesForSwitch, statusesForSwitch } from "./switch-data";

// The states and the statuses of the switch. A state is off, on, focus or disabled.
// A status is an error, and it never leans on color alone: the line, a mark and words carry it
// together. In the part, the message is drawn by the Field. Here it stands under the switch, so the
// status can be seen on its own. Each row is the shared row of a state, which centers the switch
// on the first line of its name. Two switches are too wide to stand side by side, so in the
// error the second one takes a line of its own under the first.
export const StatesForSwitch = function StatesForSwitch() {
  return (
    <StateLists
      text="What the switch shows when it is off and on, with the focus and when it can't be pressed, and what it shows when its setting is wrong."
      states={statesForSwitch.map((state) => (
        <StateRow
          key={state.key}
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
        </StateRow>
      ))}
      statuses={statusesForSwitch.map((status) => {
        const messageId = `switch-status-${status.key}`;
        return (
          <StateRow
            key={status.key}
            name={status.name}
            description={status.description}
            code={status.code}
            message={{ id: messageId, text: status.message }}
            below={
              <Switch
                aria-label={projectStory.settings[0].label}
                aria-describedby={messageId}
                aria-invalid
                defaultChecked
              />
            }>
            <Switch
              aria-label={projectStory.settings[1].label}
              aria-describedby={messageId}
              aria-invalid
            />
          </StateRow>
        );
      })}
    />
  );
};
