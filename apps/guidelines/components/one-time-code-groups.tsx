import { confirmation, oneTimeCodeGroups } from "./one-time-code-data";
import { CodeSample } from "./one-time-code-sample";
import { Row } from "./row";
import { Section } from "./section";

// The two ways a code of six characters stands: in one group, or in two with a separator
// between them. Both are live, so the arrow keys can cross the gap between the groups.
export const OneTimeCodeGroups = function OneTimeCodeGroups() {
  return (
    <Section
      id="groups"
      title="Groups"
      text="A code stands in one group, or in two with a separator between them. Either way it has six characters, and the focus walks across the gap.">
      <ul className="dash-between">
        {oneTimeCodeGroups.map((entry) => (
          <Row
            key={entry.key}
            width="field"
            name={entry.name}
            description={entry.description}
            code={entry.code}>
            <CodeSample
              groups={entry.groups}
              defaultValue={confirmation.value}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
