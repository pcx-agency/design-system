import type { ReactNode } from "react";

import { Row } from "./row";

export type SizeRow = {
  key: "small" | "default" | "large";
  name: string;
  // The height at this size, in pixels.
  height: number;
  description: string;
};

type SizeRowsProps = {
  sizes: readonly SizeRow[];
  // The part at one size. It fills the column the row gives it.
  children: (size: SizeRow) => ReactNode;
};

// The sizes of a part, one shared row for each: the part, its name and what it is for, and its
// height with the code that sets it. Every row takes the same column and the part fills it, so
// the sizes differ in height only and the names stand in one line. The column is a narrow one,
// so the words beside it keep their room. Every page of a part with sizes shows them with this,
// so they look the same from page to page.
export const SizeRows = function SizeRows({ sizes, children }: SizeRowsProps) {
  return (
    <ul className="dash-between">
      {sizes.map((size) => (
        <Row
          key={size.key}
          width="field-small"
          name={size.name}
          description={size.description}
          value={`${size.height}px`}
          code={`size="${size.key}"`}>
          <div className="w-full min-w-0">{children(size)}</div>
        </Row>
      ))}
    </ul>
  );
};
