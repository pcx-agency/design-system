import { Toggle } from "@pcx-agency/design-system/components/toggle";
import { Star } from "lucide-react";

import { Section } from "./section";

const files = ["Homepage design", "Pricing page", "Contact form"];

// A list of files, each with a toggle that stars it. The toggle has only an icon, so each
// one is named for its file.
export const ToggleInUse = function ToggleInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="An icon-only toggle at the end of each row of a list. Each one is named for its row.">
      <ul className="dash-between">
        {files.map((file, index) => (
          <li
            key={file}
            className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <p className="text-heading text-ink">{file}</p>
            <Toggle
              size="icon-small"
              color="innovation-yellow"
              defaultPressed={index === 0}
              aria-label={`Star ${file}`}>
              <Star aria-hidden="true" />
            </Toggle>
          </li>
        ))}
      </ul>
    </Section>
  );
};
