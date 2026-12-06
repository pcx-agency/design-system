import { layout } from "@pcx-agency/design-system/layout";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";

type Line = (typeof layout.lines)[number];

// Each line drawn from its own token, in the ink of the frame.
const specimens: Record<Line["key"], string> = {
  hairline: "h-(--line-hairline) bg-frame-ink",
  strong: "h-(--line-strong) bg-frame-ink",
  dash: "h-(--line-hairline) dash-top [--dash-color:var(--role-frame-ink)]",
};

const sizeOf = function sizeOf(line: Line): string {
  return `${inWords(line.pixels)} ${line.pixels === 1 ? "pixel" : "pixels"}`;
};

// The weights of a line and the length of a dash, one row for each.
export const LineWeights = function LineWeights() {
  return (
    <Section
      id="lines"
      title="Lines"
      text="Two weights of line, and one length of dash.">
      <ul className="dash-between">
        {layout.lines.map((line) => (
          <li
            key={line.key}
            className="grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-x-8 gap-y-3 py-6 first:pt-0 last:pb-0 max-narrow:grid-cols-[64px_minmax(0,1fr)] max-narrow:gap-x-6">
            <i className={`block ${specimens[line.key]}`} aria-hidden="true" />
            <div>
              <h3 className="text-heading text-ink">{line.name}</h3>
              <p className="mt-1 text-small text-muted-ink">
                {line.description}
              </p>
            </div>
            <div className="grid justify-items-end gap-1 max-narrow:col-start-2 max-narrow:justify-items-start">
              <p className="text-heading text-ink">{sizeOf(line)}</p>
              {/* Where the size moves under the name, the code lines up with it on the left. */}
              <div className="flex max-narrow:-ml-2">
                <CopyButton code={line.css} align="right" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
