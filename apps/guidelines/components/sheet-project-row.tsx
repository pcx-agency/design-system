import type { ReactNode } from "react";

import { RowWords, ScreenRow } from "./screen";

type ProjectRowProps = {
  // The project of the row: its name, its kind and the day of its last change.
  project: { name: string; type: string; changed: string };
  // What stands at the end of the row: the button that opens the details of the project.
  children: ReactNode;
};

// One project in the list of the Sheet page: its name, with its kind and its last change under
// it, and a button at its end. The example in use and the screen behind a held sheet share it,
// so the picture shows the list a person uses. The day and its month never break apart, so a
// phone never leaves a number alone on a line.
export const ProjectRow = function ProjectRow({
  project,
  children,
}: ProjectRowProps) {
  return (
    <ScreenRow>
      <RowWords
        name={project.name}
        detail={`${project.type}, changed on ${project.changed.replace(" ", "\u00a0")}`}
      />
      {children}
    </ScreenRow>
  );
};
