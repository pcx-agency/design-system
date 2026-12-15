import { Button } from "@pcx.agency/design-system/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@pcx.agency/design-system/components/empty";
import {
  IconNewPage,
  IconPicture,
} from "@pcx.agency/design-system/components/icons";

import { emptyKinds } from "./empty-data";
import { Row } from "./row";
import { Section } from "./section";

// The mark of each kind.
const marks = {
  plain: <IconNewPage />,
  outline: <IconPicture />,
};

// The kinds of an empty place: plain and in its outline. Every row is one place of the sample
// tool, in the middle of the width of the block, with its words under it. Both tiles take the
// default, Electric Blue, so the row shows the kind and nothing else.
export const EmptyKinds = function EmptyKinds() {
  return (
    <Section
      id="kinds"
      title="Kinds"
      text="An empty place says why it is empty and gives a person the next step. It may stand with no frame, or in a dashed outline.">
      <ul className="dash-between">
        {emptyKinds.map((kind) => (
          <Row
            key={kind.key}
            width="full"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <Empty
              variant={kind.key === "outline" ? "outline" : "default"}
              className="max-w-xl">
              <EmptyMedia>{marks[kind.key]}</EmptyMedia>
              <EmptyTitle>{kind.title}</EmptyTitle>
              <EmptyDescription>{kind.text}</EmptyDescription>
              <EmptyContent>
                <Button size="small">{kind.action}</Button>
              </EmptyContent>
            </Empty>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
