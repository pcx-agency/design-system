import { layout } from "@pcx.agency/design-system/layout";

import { inWords } from "./opening-facts";
import { Row } from "./row";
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

// The weights of a line and the length of a dash, one shared row for each. A line is as small
// as a control can be, so it stays beside its name on a phone.
export const LineWeights = function LineWeights() {
  return (
    <Section
      id="lines"
      title="Lines"
      text="Two weights of line, the hairline and the strong line, and one length of dash for every dashed line.">
      <ul className="dash-between">
        {layout.lines.map((line) => (
          <Row
            key={line.key}
            width="medium"
            name={line.name}
            description={line.description}
            value={sizeOf(line)}
            code={line.css}
            isKeptBeside>
            <i
              className={`block w-full ${specimens[line.key]}`}
              aria-hidden="true"
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
