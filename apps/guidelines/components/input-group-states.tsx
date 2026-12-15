import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@pcx.agency/design-system/components/input-group";
import { Label } from "@pcx.agency/design-system/components/label";

import { focusHeld } from "./focus-held";
import { inputGroupStates, inputGroupStatuses } from "./input-group-data";
import type { InputGroupRow } from "./input-group-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { StateLists } from "./state-lists";
import { StatusMessage } from "./status-message";

const { address } = projectStory;

type ExampleProps = {
  id: string;
  className?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  // The ID of the message that describes the input, in a status.
  messageId?: string;
  value?: string;
};

// The address of the project, with words before and after, in one state or status.
const Example = function Example({
  id,
  className,
  isInvalid = false,
  isDisabled = false,
  messageId,
  value = address.value,
}: ExampleProps) {
  return (
    <InputGroup className={className} disabled={isDisabled}>
      <InputGroupAddon>
        <InputGroupText>{address.before}</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        inputMode="url"
        defaultValue={value}
        aria-invalid={isInvalid}
        aria-describedby={messageId}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>{address.after}</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  );
};

// The label of one example, over its group.
const exampleLabel = function exampleLabel(id: string) {
  return <Label for={id}>{address.label}</Label>;
};

// One row of the list: the group in the state or status, under its label.
const renderRow = function renderRow(row: InputGroupRow) {
  const id = `input-group-${row.key}`;
  const messageId = row.message === undefined ? undefined : `${id}-message`;
  const example = (
    <Example
      id={id}
      className={row.isHeld ? focusHeld : undefined}
      isInvalid={row.isInvalid}
      isDisabled={row.isDisabled}
      messageId={messageId}
      value={row.value}
    />
  );
  return (
    <Row
      key={row.key}
      width="field-large"
      level={4}
      name={row.name}
      description={row.description}
      code={row.code}
      above={exampleLabel(id)}
      belowControl={
        messageId === undefined ? null : (
          <StatusMessage id={messageId} status={row.status ?? "error"}>
            {row.message}
          </StatusMessage>
        )
      }>
      {row.status === undefined ? (
        example
      ) : (
        <div className="w-full" data-status={row.status}>
          {example}
        </div>
      )}
    </Row>
  );
};

// The states and the statuses of the group, in two lists, as the input page shows its own. A
// state is what the group shows at rest, from the keyboard and when it can't be used. A status
// is the line of an error, a warning or a success.
export const InputGroupStates = function InputGroupStates() {
  return (
    <StateLists
      text="What the group shows at rest, from the keyboard and when it can't be used, and what it shows when its content is wrong, doubtful or right."
      states={inputGroupStates.map(renderRow)}
      statuses={inputGroupStatuses.map(renderRow)}
    />
  );
};
