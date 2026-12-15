"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { SkeletonGroup } from "@pcx.agency/design-system/components/skeleton";
import { useEffect, useRef, useState } from "react";

import { inWords } from "./opening-facts";
import { storyReview } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { FindingRow, WaitingFindingRow } from "./review-rows";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";
import { loadingTime, skeletonDelay } from "./skeleton-data";

const waiting = "Loading the findings";

// The four findings of a review that lose the most orders.
const shown = storyReview.findings.slice(0, 4);

// The latest findings of a review in the review tool. The button loads them again. The rows
// stay for a short moment, as a wait too short to notice shows nothing, then each row gives way
// to fields of its own shape, one for each of its pieces, at the height that piece takes, until
// the rows come back. So the list keeps its height, and the button and the list never move.
// The fields stand in a group with the words "Loading the findings", so a screen reader says
// one thing, once. The read-out counts the loads that ended, so it never says the word of the
// group again.
export const SkeletonInUse = function SkeletonInUse() {
  const [isLoading, setIsLoading] = useState(false);
  const [loads, setLoads] = useState(0);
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
      text="The findings load for a moment, and each row replaces its fields where they stand. The list keeps its height from the first moment to the last."
      head={
        <Readout label="Loads ended" className="mt-7">
          {loads === 0 ? readoutWords.none : inWords(loads)}
        </Readout>
      }>
      <ScreenHead
        title="Latest findings"
        text="The four findings that lose the most orders, each with its page and its cost.">
        <Button size="small" onClick={load}>
          Load again
        </Button>
      </ScreenHead>
      {isLoading ? (
        <SkeletonGroup label={waiting}>
          <ScreenList>
            {shown.map((finding, index) => (
              <WaitingFindingRow key={finding.key} index={index} />
            ))}
          </ScreenList>
        </SkeletonGroup>
      ) : (
        <ScreenList>
          {shown.map((finding) => (
            <FindingRow key={finding.key} finding={finding} />
          ))}
        </ScreenList>
      )}
    </Section>
  );
};
