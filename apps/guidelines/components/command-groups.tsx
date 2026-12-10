"use client";

import { useState } from "react";

import { contentsForCommand } from "./command-data";
import { ShownForCommand } from "./command-shown";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// What a command holds beyond plain rows: groups with a line between them, a mark at the start
// of a row, keys at its end, and a row that can't run now. Each is a live command, in the
// middle of the first column of its row, with its words beside it. The action run last is read
// out beside them.
export const GroupsForCommand = function GroupsForCommand() {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="groups"
      title="Groups"
      text="The rows of a command can stand in named groups, open with an icon of their action, show its keys, or wait half as strong until it can run."
      head={
        <Readout label="Last action" className="mt-7">
          {last}
        </Readout>
      }>
      <ul className="dash-between">
        {contentsForCommand.map((content) => (
          <Row
            key={content.key}
            width="panel"
            name={content.name}
            description={content.description}
            code={content.code}>
            <ShownForCommand
              list={content.key}
              isHighlighted={false}
              onRun={setLast}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
