import type { ReactNode } from "react";

import { Row } from "./row";

export type SizeRow = {
  key: "small" | "default" | "large";
  name: string;
  // The height at this size, in pixels.
  height: number;
  description: string;
};

// How wide a field stands at each size. A larger field is a longer one, so its letters have
// room and it never looks squeezed. Where the row is narrower, a field takes what it finds.
const widths: Record<SizeRow["key"], string> = {
  small: "w-56",
  default: "w-72",
  large: "w-96",
};

type SizeRowsProps = {
  sizes: readonly SizeRow[];
  // For a part much taller than a line, such as a multi-line input: the name starts at the
  // top, level with the top of the part.
  isTall?: boolean;
  // The part at one size. It fills the width the row gives it.
  children: (size: SizeRow) => ReactNode;
};

// The sizes of a field, one shared row for each: the field at a width that suits its size, its
// name and what it is for, and its height with the code that sets it. Every page of a field
// shows its sizes with this, so they look the same from page to page.
export const SizeRows = function SizeRows({
  sizes,
  isTall = false,
  children,
}: SizeRowsProps) {
  return (
    <ul className="dash-between">
      {sizes.map((size) => (
        <Row
          key={size.key}
          width="field-large"
          name={size.name}
          description={size.description}
          value={`${size.height}px`}
          isTall={isTall}
          code={`size="${size.key}"`}>
          <div className={`max-w-full ${widths[size.key]}`}>
            {children(size)}
          </div>
        </Row>
      ))}
    </ul>
  );
};
