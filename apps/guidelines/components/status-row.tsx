import type { StatusKey } from "@pcx.agency/design-system/components/status-marks";
import type { ReactNode } from "react";

import { Row } from "./row";
import type { RowWidth } from "./row";
import { StatusMessage } from "./status-message";

type StatusRowProps = {
  // The width of the row, picked for the field of the list.
  width: RowWidth;
  status: {
    key: StatusKey;
    name: string;
    description: string;
    code: string;
    message: string;
  };
  // The ID of the message, which the control names to be described by it.
  messageId: string;
  // The field in the status, live.
  children: ReactNode;
};

// One row of a status of a field, under the sub-heading of the statuses: the field, with the
// message of its status under it, as the Field puts it, so a status can be seen on its own. A
// warning or a success comes from the box around the field, as it does in the Field, and an
// error is set on the field itself, with `aria-invalid`. The pages of the input, the select and
// the native select show their statuses with this.
export const StatusRow = function StatusRow({
  width,
  status,
  messageId,
  children,
}: StatusRowProps) {
  return (
    <Row
      width={width}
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
        {children}
      </div>
    </Row>
  );
};
