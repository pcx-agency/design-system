import {
  confirmation,
  oneTimeCodeStates,
  oneTimeCodeStatus,
} from "./one-time-code-data";
import { CodeSample } from "./one-time-code-sample";
import { Row } from "./row";
import { StateLists } from "./state-lists";

// The states and the status of the code. A state is rest, focus, filled or disabled. A status
// is an error, and it never leans on color alone: the lines, a mark and words carry it
// together. The rest row stays live, so a person can try the part there. Every other state is
// held as a picture, without the keyboard or a pointer.
export const OneTimeCodeStates = function OneTimeCodeStates() {
  return (
    <StateLists
      text="What the code shows at rest, in focus, filled and when it can't be used, and what it shows when the code is wrong."
      states={oneTimeCodeStates.map((state) => (
        <Row
          key={state.key}
          width="field"
          level={4}
          name={state.name}
          description={state.description}
          code={state.code}
          isPicture={state.key !== "rest"}>
          <CodeSample
            defaultValue={state.value}
            focusAt={state.focusAt}
            isDisabled={state.isDisabled}
          />
        </Row>
      ))}
      statuses={
        <Row
          width="field"
          level={4}
          name={oneTimeCodeStatus.name}
          description={oneTimeCodeStatus.description}
          code={oneTimeCodeStatus.code}>
          <CodeSample
            defaultValue={confirmation.value}
            error={oneTimeCodeStatus.message}
          />
        </Row>
      }
    />
  );
};
