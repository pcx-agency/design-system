import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";

import { multiLineInputStatuses } from "./multi-line-input-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { StatusMessage } from "./status-message";

// The brief in each status: empty where it is missing, short where it says too little, and
// full where it is ready.
const examples = {
  error: {
    value: "",
    message: "Write a few lines about the project.",
  },
  warning: {
    value: "A new website for the studio.",
    message: "A few more lines would help the team start.",
  },
  success: {
    value:
      "A new website for the studio, with a page for each project and a way for clients to book a first call.",
    message: "The brief is ready for the team to read.",
  },
} as const;

// The statuses of the multi-line input are the input's. A status never leans on color alone: the
// line, a mark and words carry it together.
export const MultiLineInputStatuses = function MultiLineInputStatuses() {
  return (
    <Section
      id="statuses"
      title="Statuses"
      text="The same three as the input, set the same way. An error takes aria-invalid, and a warning or a success is set on a wrapper.">
      <ul className="dash-between">
        {multiLineInputStatuses.map((status) => {
          const messageId = `multi-line-input-status-${status.key}`;
          return (
            <Row
              key={status.key}
              width="field-large"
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
      </ul>
    </Section>
  );
};
