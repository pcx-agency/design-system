import { Badge } from "@pcx-agency/design-system/components/badge";
import { Separator } from "@pcx-agency/design-system/components/separator";
import { Fragment } from "react";

import { Section } from "./section";

const items = [
  { name: "Save changes", state: "Ready" },
  { name: "Share a link", state: "In review" },
  { name: "Archive the file", state: "Published" },
];

// A stack of rows with a hairline between them only: none above the first, none below the
// last. The rows take the full width of their cell, so the badges at their ends stand on its
// right edge. The padding of a row sets the space around the line.
export const SeparatorInUse = function SeparatorInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="A stack of rows with a separator between them only, never above the first or below the last.">
      <div>
        {items.map((item, index) => (
          <Fragment key={item.name}>
            {index > 0 && <Separator />}
            <div className="flex items-center justify-between gap-4 py-5 text-heading text-ink first:pt-0 last:pb-0">
              {item.name}
              <Badge point>{item.state}</Badge>
            </div>
          </Fragment>
        ))}
      </div>
    </Section>
  );
};
