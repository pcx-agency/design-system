import { NativeSelect } from "@pcx-agency/design-system/components/native-select";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { NativeTypeChoices } from "./native-select-choices";
import {
  nativeSelectStates,
  nativeSelectStatuses,
  typeValue,
} from "./native-select-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { StateLists } from "./state-lists";
import { StatusMessage } from "./status-message";

type SpecimenProps = {
  name: string;
  // The chosen row. An empty value leaves the first row, which asks for a choice.
  value?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  // The ID of the message that describes the select, for a status.
  messageId?: string;
  // The classes that hold the select in a state, so it shows without a pointer.
  held?: string;
};

// A native select that shows one state. A held one is for the eye only: it takes no pointer
// and stays out of the way of the keyboard. The classes go to the wrapper, which has the corner
// the outline follows.
const Specimen = function Specimen({
  name,
  value = typeValue,
  isDisabled = false,
  isInvalid = false,
  messageId,
  held = "",
}: SpecimenProps) {
  return (
    <NativeSelect
      aria-label={`${projectStory.type.label}, ${name.toLowerCase()}`}
      aria-describedby={messageId}
      defaultValue={value}
      disabled={isDisabled}
      aria-invalid={isInvalid || undefined}
      tabIndex={held ? -1 : undefined}
      className={held}>
      <NativeTypeChoices />
    </NativeSelect>
  );
};

const controls: Record<string, ReactNode> = {
  rest: <Specimen name="Rest" />,
  focus: (
    <Specimen
      name="Focus"
      held={`pointer-events-none rounded-control ${focusHeld}`}
    />
  ),
  disabled: <Specimen name="Disabled" isDisabled />,
};

// The states and the statuses of the native select. The focus state is held, so it shows
// without the keyboard. A status carries a line, a mark and words together. In the part, the
// message is drawn by the Field. Here it stands under the select, as the Field puts it, so a
// status can be seen on its own.
export const NativeSelectStates = function NativeSelectStates() {
  return (
    <StateLists
      text="What the select shows at rest, from the keyboard, when it can't be pressed, and in each status. A status carries a line, a mark and words together."
      states={nativeSelectStates.map((state) => (
        <Row
          key={state.key}
          width="field"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture={state.key === "focus"}>
          {controls[state.key]}
        </Row>
      ))}
      statuses={nativeSelectStatuses.map((status) => {
        const messageId = `native-select-status-${status.key}`;
        return (
          <Row
            key={status.key}
            width="field"
            level={4}
            name={status.name}
            description={status.description}
            code={status.code}
            belowControl={
              <StatusMessage id={messageId} status={status.key}>
                {status.message}
              </StatusMessage>
            }>
            <div
              className="w-full"
              data-status={status.key === "error" ? undefined : status.key}>
              {/* An error asks for a choice, so its select shows none yet, as its message says. */}
              <Specimen
                name={status.name}
                value={status.key === "error" ? "" : typeValue}
                isInvalid={status.key === "error"}
                messageId={messageId}
              />
            </div>
          </Row>
        );
      })}
    />
  );
};
