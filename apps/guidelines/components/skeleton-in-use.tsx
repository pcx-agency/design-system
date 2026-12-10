"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Skeleton,
  SkeletonGroup,
} from "@pcx-agency/design-system/components/skeleton";
import { useEffect, useRef, useState } from "react";

import { inWords } from "./opening-facts";
import { storyCounts } from "./project-story";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { loadingTime, projectLines, skeletonDelay } from "./skeleton-data";
import { ProjectRow, ProjectRowWaiting } from "./skeleton-rows";

const waiting = "Loading the projects";

// The list of the projects of the studio in the sample tool. The button loads them again. The
// rows stay for a short moment, as a wait too short to notice shows nothing, then give way to
// fields of the same size until the rows come back. The rows keep their height, so the button
// and the list under it never move. The fields stand in a group with the words "Loading the
// projects", so a screen reader says one thing, once. The read-out counts the loads that ended,
// so it never says the word of the group again, and names the project opened last.
export const SkeletonInUse = function SkeletonInUse() {
  const [isLoading, setIsLoading] = useState(false);
  const [loads, setLoads] = useState(0);
  const [opened, setOpened] = useState<string>(readoutWords.nothing);
  const timers = useRef<number[]>([]);

  const stop = function stop() {
    for (const timer of timers.current) {
      window.clearTimeout(timer);
    }
    timers.current = [];
  };

  useEffect(() => stop, []);

  const load = function load() {
    stop();
    timers.current = [
      window.setTimeout(() => {
        setIsLoading(true);
      }, skeletonDelay),
      window.setTimeout(() => {
        setIsLoading(false);
        setLoads((count) => count + 1);
      }, loadingTime),
    ];
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects load for a moment, and the rows replace the fields where they stand. The list keeps its height from the first moment to the last."
      head={
        <Readouts
          className="mt-7"
          items={[
            {
              label: "Loads ended",
              value: loads === 0 ? readoutWords.none : inWords(loads),
            },
            { label: "Last opened", value: opened },
          ]}
        />
      }>
      <ScreenHead
        title="Projects"
        text={`${inWords(projectLines.length)} of the ${storyCounts.projects.words} projects of the studio, with the person who leads each and the day it is due.`}>
        <Button size="small" onClick={load}>
          Load again
        </Button>
      </ScreenHead>
      {isLoading ? (
        <SkeletonGroup label={waiting}>
          <ScreenList>
            {projectLines.map((line) => (
              <ScreenRow key={line.key}>
                <ProjectRowWaiting />
                <Skeleton className="h-8 w-16" />
              </ScreenRow>
            ))}
          </ScreenList>
        </SkeletonGroup>
      ) : (
        <ScreenList>
          {projectLines.map((line) => (
            <ScreenRow key={line.key}>
              <ProjectRow line={line} />
              <Button
                variant="ghost"
                color="ink"
                size="small"
                className="w-16"
                aria-label={`Open ${line.name}`}
                onClick={() => {
                  setOpened(line.name);
                }}>
                Open
              </Button>
            </ScreenRow>
          ))}
        </ScreenList>
      )}
    </Section>
  );
};
