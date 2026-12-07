import type { ReactNode } from "react";

import { Row } from "./row";
import { StatusMessage } from "./status-message";

type StateRowProps = {
  name: string;
  description: string;
  // The code that sets the state, which the button copies.
  code: string;
  // The message of an error, with the ID a control names to be described by it.
  message?: { id: string; text: string };
  // True when the control only pictures a state, so a screen reader passes it by.
  isPicture?: boolean;
  // A second control that is too wide to stand beside the first. It takes a line of its own
  // under it, so the first one stays centered on the name.
  below?: ReactNode;
  // The control of the row. Where two fit side by side, both stand on the line of the name.
  children: ReactNode;
};

// One row of a state or a status of a small control, under the sub-heading of its list: the
// shared row, with the control in its small column and the message under the description. The
// pages of the check box, the radio group and the switch all show their states with this.
export const StateRow = function StateRow({
  name,
  description,
  code,
  message,
  isPicture = false,
  below,
  children,
}: StateRowProps) {
  return (
    <Row
      width="small"
      level={4}
      name={name}
      description={description}
      code={code}
      isPicture={isPicture}
      belowControl={
        below ? (
          <div className="mt-2 flex h-(--text-heading--line-height) items-center">
            {below}
          </div>
        ) : null
      }
      belowDescription={
        message ? (
          <StatusMessage id={message.id} status="error">
            {message.text}
          </StatusMessage>
        ) : null
      }>
      {children}
    </Row>
  );
};
