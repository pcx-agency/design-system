import { Skeleton } from "@pcx.agency/design-system/components/skeleton";

import { PersonAvatar } from "./avatar-person";
import type { ProjectLine } from "./skeleton-data";

// The words of a project row: its name, and under it the day it is due. Each line is 20 pixels
// tall, the line of the small style, so the two lines stand 40 pixels high with the avatar.
const lineBox = "flex h-5 items-center";

// A row of the project list as it arrives: the avatar of the person, at its default size of 40
// pixels, the name of the project and the day it is due. The width of the words is set, so a
// row that waits stands as wide.
export const ProjectRow = function ProjectRow({ line }: { line: ProjectLine }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <PersonAvatar person={line.person} />
      <div className="w-32 min-w-0">
        <p className={`${lineBox} text-small font-semi-bold text-ink`}>
          {line.name}
        </p>
        <p className={`${lineBox} text-small text-muted-ink`}>Due {line.due}</p>
      </div>
    </div>
  );
};

// The same row while it waits: a circle of the avatar's size and two lines of the same boxes,
// so the two versions are as tall and start and end on the same edges. Nothing moves when the
// words arrive.
export const ProjectRowWaiting = function ProjectRowWaiting() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Skeleton className="size-10 shrink-0 rounded-pill" />
      <div className="w-32 min-w-0">
        <div className={lineBox}>
          <Skeleton className="h-4 w-28" />
        </div>
        <div className={lineBox}>
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  );
};
