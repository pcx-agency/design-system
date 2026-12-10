import { IconSuccess } from "@pcx-agency/design-system/components/icons";
import { Spinner } from "@pcx-agency/design-system/components/spinner";
import type { FunctionComponent } from "react";

import { inWords } from "./opening-facts";
import { Section } from "./section";
import { SpinnerCase } from "./spinner-case";
import {
  moreProjectsWords,
  spinnerFiles,
  spinnerOpeningProject,
  spinnerProjectRows,
  spinnerSizes,
} from "./spinner-data";
import type { SpinnerSize } from "./spinner-data";

// The small size, at the end of a row of files: one file is uploaded, and the other is still on
// its way, with the spinner before its word.
const FilesScene = function FilesScene() {
  return (
    <ul className="w-full dash-between">
      {spinnerFiles.map((file) => (
        <li
          key={file.name}
          className="flex items-center justify-between gap-6 py-4 first:pt-0 last:pb-0">
          <div className="min-w-0">
            <p className="truncate text-body font-semi-bold text-ink">
              {file.name}
            </p>
            <p className="text-small text-muted-ink">{file.line}</p>
          </div>
          <p
            className={`flex shrink-0 items-center gap-2 text-small font-semi-bold ${file.isWaiting ? "text-ink" : "text-success-ink"}`}>
            {file.isWaiting ? (
              <Spinner label="" className="size-4" />
            ) : (
              <IconSuccess className="size-4" />
            )}
            {file.end}
          </p>
        </li>
      ))}
    </ul>
  );
};

// The medium size, at the foot of a list of projects that waits for its next rows.
const MoreProjectsScene = function MoreProjectsScene() {
  return (
    <div className="w-full">
      <ul className="dash-between">
        {spinnerProjectRows.map((project) => (
          <li
            key={project.name}
            className="flex items-baseline justify-between gap-6 py-4 first:pt-0">
            <p className="text-body font-semi-bold text-ink">{project.name}</p>
            <p className="text-small text-muted-ink">{project.due}</p>
          </li>
        ))}
      </ul>
      <p className="flex items-center justify-center gap-3 dash-top pt-5 text-body text-muted-ink">
        <Spinner label="" className="size-5 text-ink" />
        {moreProjectsWords}
      </p>
    </div>
  );
};

// The large size, beside the heading of a project that opens.
const OpeningScene = function OpeningScene() {
  return (
    <div className="w-full">
      <p className="flex items-center gap-3 text-heading text-ink">
        <Spinner label="" className="size-6" />
        {spinnerOpeningProject.title}
      </p>
      <p className="mt-1 pl-9 text-body text-pretty text-muted-ink">
        {spinnerOpeningProject.line}
      </p>
    </div>
  );
};

const scenes: Record<SpinnerSize["key"], FunctionComponent> = {
  small: FilesScene,
  default: MoreProjectsScene,
  large: OpeningScene,
};

// The spinner at each size, one case for each: its name, its size and its sentence, then the
// place it suits on a stage under them, beside the style of words of that place, so the sizes
// are seen at work. The words say what is under way, so each spinner has an empty label and a
// screen reader hears the words once. Each example is a picture.
export const SpinnerSizes = function SpinnerSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(spinnerSizes.length)} sizes, one for each style of words a spinner stands beside. A size class of the caller sets it.`}>
      <ul className="dash-between">
        {spinnerSizes.map((size) => {
          const Scene = scenes[size.key];
          return (
            <SpinnerCase
              key={size.key}
              name={size.name}
              description={size.description}
              value={`${size.height}px`}
              code={`className="${size.className}"`}
              isPicture>
              <Scene />
            </SpinnerCase>
          );
        })}
      </ul>
    </Section>
  );
};
