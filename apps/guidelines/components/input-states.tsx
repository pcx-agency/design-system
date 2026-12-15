import { Input } from "@pcx.agency/design-system/components/input";

import { inputStates, inputStatuses } from "./input-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { StateLists } from "./state-lists";
import { StatusRow } from "./status-row";

// The states and the statuses of the input. A state is rest, focus or disabled. A status is
// an error, a warning or a success, and it never leans on color alone: the line, a mark and
// words carry it together. In the part, the message is drawn by the Field. Here it stands
// under the input, as the Field puts it, so a status can be seen on its own.
export const InputStates = function InputStates() {
  return (
    <StateLists
      text="What the input shows at rest, from the keyboard and when it can't be used, and what it shows when its content is wrong, doubtful or right."
      states={inputStates.map((state) => (
        <Row
          key={state.key}
          width="field-large"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture>
          <Input
            tabIndex={-1}
            readOnly
            disabled={state.isDisabled}
            placeholder={projectStory.name.placeholder}
            className={`pointer-events-none ${state.held}`}
          />
        </Row>
      ))}
      statuses={inputStatuses.map((status) => {
        const messageId = `input-status-${status.key}`;
        return (
          <StatusRow
            key={status.key}
            width="field-large"
            status={status}
            messageId={messageId}>
            <Input
              defaultValue={
                status.key === "error"
                  ? ""
                  : status.key === "warning"
                    ? projectStory.name.taken
                    : projectStory.name.value
              }
              aria-label={`${projectStory.name.label}, ${status.name.toLowerCase()}`}
              aria-describedby={messageId}
              aria-invalid={status.key === "error" ? true : undefined}
            />
          </StatusRow>
        );
      })}
    />
  );
};
