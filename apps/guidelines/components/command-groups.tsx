import { contentsForCommand } from "./command-data";
import { ShownForCommand } from "./command-shown";
import { Row } from "./row";
import { Section } from "./section";

// What a command holds beyond plain rows: groups with a line between them, a mark at the start
// of a row, and keys at its end. Each is a live command, at the start of the first column of
// its row, with its words beside it.
export const GroupsForCommand = function GroupsForCommand() {
  return (
    <Section
      id="groups"
      title="Groups"
      text="The rows of a command can stand in named groups, open with an icon of their action, or show its keys.">
      <ul className="dash-between">
        {contentsForCommand.map((content) => (
          <Row
            key={content.key}
            width="panel"
            name={content.name}
            description={content.description}
            code={content.code}>
            <ShownForCommand list={content.key} isHighlighted={false} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
