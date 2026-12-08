import { contextMenuContents } from "./context-menu-data";
import { ContextMenuHeld } from "./context-menu-held";
import { Row } from "./row";
import { Section } from "./section";

// What a context menu holds: actions, choices and an inner menu. Each is a picture of the menu
// held open, in the middle of the first column of its row, with its words beside it. The rows
// are the Menu's own, so the Menu page shows each of them live.
export const ContextMenuContents = function ContextMenuContents() {
  return (
    <Section
      id="contents"
      title="Contents"
      text="The rows of a context menu are the rows of the Menu, the same parts. A menu holds what a person can do to the area that was pressed.">
      <ul className="dash-between">
        {contextMenuContents.map((content) => (
          <Row
            key={content.key}
            width="panel"
            name={content.name}
            description={content.description}
            code={content.code}
            isPicture>
            <ContextMenuHeld kind={content.key} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
