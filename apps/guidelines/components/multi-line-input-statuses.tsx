import { MultiLineInput } from "@pcx.agency/design-system/components/multi-line-input";

import { inputStates } from "./input-data";
import { multiLineInputStatuses } from "./multi-line-input-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { StateLists } from "./state-lists";
import { StatusMessage } from "./status-message";

// The brief in each status: empty where it is missing, short where it says too little, and
// full where it is ready.
const examples = {
  error: {
    value: "",
    message: "Write a few lines about the project.",
  },
  warning: {
    value: "A new website for the team.",
    message: "A few more lines would help the team start.",
  },
  success: {
    value:
      "A new website for the team, with a page for each project and a way for clients to book a first call.",
    message: "The brief is ready for the team to read.",
  },
} as const;

// The states and the statuses of the multi-line input are the input's. A status never leans on
// color alone: the line, a mark and words carry it together.
export const MultiLineInputStatuses = function MultiLineInputStatuses() {
  return (
    <StateLists
      text="What the multi-line input shows at rest, from the keyboard and when it can't be used, and what it shows when its brief is missing, short or ready. The states and the three statuses are the Input's, set the same way: an error takes aria-invalid, and a warning or a success takes data-status on a wrapper around it."
      states={inputStates.map((state) => (
        <Row
          key={state.key}
          width="field-large"
          level={4}
          name={state.name}
          description={state.description.replaceAll(
            "input",
            "multi-line input",
          )}
          code={state.code}
          isPicture>
          <MultiLineInput
            tabIndex={-1}
            readOnly
            disabled={state.isDisabled}
            placeholder={projectStory.brief.placeholder}
            aria-label={`${projectStory.brief.label}, ${state.name.toLowerCase()}`}
            className={`pointer-events-none ${state.held}`}
          />
        </Row>
      ))}
      statuses={multiLineInputStatuses.map((status) => {
        const messageId = `multi-line-input-status-${status.key}`;
        return (
          <Row
            key={status.key}
            width="field-large"
            level={4}
            name={status.name}
            description={status.description.replaceAll(
              "input",
              "multi-line input",
            )}
            code={status.code}
            belowControl={
              <StatusMessage id={messageId} status={status.key}>
                {examples[status.key].message}
              </StatusMessage>
            }>
            <div
              className="w-full"
              data-status={status.key === "error" ? undefined : status.key}>
              <MultiLineInput
                defaultValue={examples[status.key].value}
                placeholder={projectStory.brief.placeholder}
                aria-label={`${projectStory.brief.label}, ${status.name.toLowerCase()}`}
                aria-describedby={messageId}
                aria-invalid={status.key === "error" ? true : undefined}
              />
            </div>
          </Row>
        );
      })}
    />
  );
};
