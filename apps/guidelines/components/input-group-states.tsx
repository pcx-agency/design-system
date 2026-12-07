import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@pcx-agency/design-system/components/input-group";
import { Label } from "@pcx-agency/design-system/components/label";

import { focusHeld } from "./focus-held";
import { inputGroupStates, inputGroupStatuses } from "./input-group-data";
import type { InputGroupRow } from "./input-group-data";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { StateLists } from "./state-lists";

const { address } = projectStory;

type ExampleProps = {
  id: string;
  className?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
};

// The address of the project, with words before and after, in one state or status.
const Example = function Example({
  id,
  className,
  isInvalid = false,
  isDisabled = false,
}: ExampleProps) {
  return (
    <InputGroup className={className} disabled={isDisabled}>
      <InputGroupAddon>
        <InputGroupText>{address.before}</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        inputMode="url"
        defaultValue={address.value}
        aria-invalid={isInvalid}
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
  const example = (
    <Example
      id={id}
      className={row.isHeld ? focusHeld : undefined}
      isInvalid={row.isInvalid}
      isDisabled={row.isDisabled}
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
      above={exampleLabel(id)}>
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

// The states and the statuses of the group, in two lists. A state is what the group shows
// from the keyboard and when it can't be used. A status is the line of an error, a warning or
// a success.
export const InputGroupStates = function InputGroupStates() {
  return (
    <StateLists
      text="The states are the focus and disabled. The statuses are an error, a warning and a success."
      states={inputGroupStates.map(renderRow)}
      statuses={inputGroupStatuses.map(renderRow)}
    />
  );
};
