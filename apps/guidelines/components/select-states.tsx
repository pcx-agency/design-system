"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { TypeChoices } from "./select-choices";
import {
  selectStates,
  selectStatuses,
  typeDisabled,
  typeItems,
  typeValue,
} from "./select-data";
import { SelectHeld } from "./select-held";
import { StateLists } from "./state-lists";
import { StatusMessage } from "./status-message";

type SpecimenProps = {
  name: string;
  value?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  // The ID of the message that describes the trigger, for a status.
  messageId?: string;
  // The classes that hold the trigger in a state, so it shows without a pointer.
  held?: string;
};

// A select that shows one state. A held one is for the eye only: it takes no pointer and
// stays out of the way of the keyboard.
const Specimen = function Specimen({
  name,
  value,
  isDisabled = false,
  isInvalid = false,
  messageId,
  held = "",
}: SpecimenProps) {
  return (
    <Select items={typeItems} defaultValue={value} disabled={isDisabled}>
      <SelectTrigger
        aria-label={`${projectStory.type.label}, ${name.toLowerCase()}`}
        aria-describedby={messageId}
        aria-invalid={isInvalid || undefined}
        tabIndex={held ? -1 : undefined}
        className={held}>
        <SelectValue placeholder={projectStory.type.placeholder} />
      </SelectTrigger>
      <SelectContent>
        <TypeChoices />
      </SelectContent>
    </Select>
  );
};

const controls: Record<string, ReactNode> = {
  "rest": <Specimen name="Rest" />,
  "open": <SelectHeld name="Open" />,
  "focus": (
    <Specimen
      name="Focus"
      value={typeValue}
      held={`pointer-events-none ${focusHeld}`}
    />
  ),
  "disabled": <Specimen name="Disabled" value={typeValue} isDisabled />,
  "disabled-row": (
    <SelectHeld name="Disabled row" valueDisabled={typeDisabled} />
  ),
};

// The rows that are pictures: the focus, held without the keyboard, and the open panel, held
// open with the disabled row in view.
const pictures: readonly string[] = ["open", "focus", "disabled-row"];

// The states and the statuses of the select. The rest and the disabled states are live, and the
// others are held, so each shows the state its name says. A status carries a line, a mark and
// words together. In the part, the message is drawn by the Field. Here it stands under the
// trigger, as the Field puts it, so a status can be seen on its own.
export const SelectStates = function SelectStates() {
  return (
    <StateLists
      text="What the trigger shows at rest, when it is open, from the keyboard, when it can't be pressed, and in each status. A status carries a line, a mark and words together."
      states={selectStates.map((state) => (
        <Row
          key={state.key}
          width="field"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture={pictures.includes(state.key)}>
          {controls[state.key]}
        </Row>
      ))}
      statuses={selectStatuses.map((status) => {
        const messageId = `select-status-${status.key}`;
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
              <Specimen
                name={status.name}
                value={status.key === "error" ? undefined : typeValue}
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
