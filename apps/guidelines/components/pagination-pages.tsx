"use client";

import { useState } from "react";

import { inWords } from "./opening-facts";
import { countForPagination, readoutForPagination } from "./pagination-data";
import { Run } from "./pagination-run";
import { Readouts } from "./readout";
import { Section } from "./section";

// A run of pages. The page the person is on is read out, and the run changes with it: the
// ellipses move, and the ends lose their previous and their next.
export const PaginationPages = function PaginationPages() {
  const [page, setPage] = useState(6);

  return (
    <Section
      id="run"
      title="Run"
      text={`A run of ${inWords(countForPagination).toLowerCase()} pages with three dots for the pages left out. Press a page, previous or next.`}>
      <Run
        page={page}
        onPage={setPage}
        label="Pages of the project list"
        className="justify-center"
      />
      <Readouts
        layout="beside"
        className="mt-10"
        items={[
          {
            label: "Current page",
            value: readoutForPagination(page, countForPagination),
          },
        ]}
      />
    </Section>
  );
};
