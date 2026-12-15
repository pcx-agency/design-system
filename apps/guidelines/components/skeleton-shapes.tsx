import { Button } from "@pcx.agency/design-system/components/button";
import { Skeleton } from "@pcx.agency/design-system/components/skeleton";
import type { ReactNode } from "react";

import { PersonAvatar } from "./avatar-person";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { projectLines, shapes } from "./skeleton-data";

const [first] = projectLines;

type PropsForPair = {
  // The skeleton, then the thing it stands for.
  waiting: ReactNode;
  arrived: ReactNode;
};

// A skeleton and the real thing it stands for, side by side. Both stand
// in boxes of one size and share a middle line, so the eye finds the two edges on the same
// lines: the page proves that nothing moves when the real thing arrives.
const Pair = function Pair({ waiting, arrived }: PropsForPair) {
  return (
    <div className="grid w-full grid-cols-2 items-center gap-6">
      <div className="grid justify-items-center">{waiting}</div>
      <div className="grid justify-items-center">{arrived}</div>
    </div>
  );
};

// What each shape stands for, by the key of the shape, each beside what it replaces.
const specimens: Record<string, ReactNode> = {
  line: (
    <Pair
      waiting={
        <div className="flex h-5 w-28 items-center">
          <Skeleton className="h-4 w-28" />
        </div>
      }
      arrived={
        <p className="flex h-5 w-28 items-center justify-center text-small font-semi-bold text-ink">
          {first?.name}
        </p>
      }
    />
  ),
  circle: (
    <Pair
      waiting={<Skeleton className="size-10 rounded-pill" />}
      arrived={first ? <PersonAvatar person={first.person} /> : null}
    />
  ),
  block: (
    <Pair
      waiting={<Skeleton className="h-10 w-32" />}
      arrived={<Button className="w-32">{projectStory.change.save}</Button>}
    />
  ),
};

// The two column heads of the list, said once above its first row: the skeleton, then the thing
// it stands for. The grid is the grid of a pair, so each head stands over its column.
const heads = (
  <div className="grid w-full grid-cols-2 gap-6">
    <p className="text-center label">Loading</p>
    <p className="text-center label">Loaded</p>
  </div>
);

// The three shapes of a skeleton, one row each: a line of words, the circle for the place of a
// person's picture, and a block. Each stands beside the real thing it replaces, at the same
// size, so the row is a picture and takes no focus.
export const SkeletonShapes = function SkeletonShapes() {
  return (
    <Section
      id="shapes"
      title="Shapes"
      text="A skeleton has no shape of its own: its classes give it the size of what it replaces. Each shape here stands beside the real thing, at the same size.">
      <ul className="dash-between">
        {shapes.map((shape, position) => (
          <Row
            key={shape.key}
            above={position === 0 ? heads : undefined}
            width="field-large"
            name={shape.name}
            description={shape.description}
            code={shape.code}
            isPicture>
            {specimens[shape.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
