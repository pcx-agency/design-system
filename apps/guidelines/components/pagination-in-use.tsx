"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { useState } from "react";

import { inWords } from "./opening-facts";
import {
  projectsForPagination,
  readoutForPagination,
  sizeForPagination,
} from "./pagination-data";
import { Run } from "./pagination-run";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

const total = Math.ceil(projectsForPagination.length / sizeForPagination);
const count = inWords(projectsForPagination.length).toLowerCase();

// The projects screen of the sample tool: its head with an action, the projects of one page
// in lines, each with the person who looks after it under its name and its state at the end,
// and the pagination in the middle under the list. The list changes with the page,
// and the page is read out.
export const PaginationInUse = function PaginationInUse() {
  const [page, setPage] = useState(2);
  const first = (page - 1) * sizeForPagination;
  const shown = projectsForPagination.slice(first, first + sizeForPagination);

  return (
    <Section
      id="in-use"
      title="In use"
      text="A list of projects, four to a page. The pagination stands in the middle under the list, and its links are the pages of the list."
      head={
        <Readout label="Current page" className="mt-7">
          {readoutForPagination(page, total)}
        </Readout>
      }>
      <ScreenHead
        title="Projects"
        text={`The team has ${count} projects, and the one edited last stands at the top.`}>
        <Button size="small">New project</Button>
      </ScreenHead>
      <ul className="dash-between dash-top">
        {shown.map((project) => (
          <li
            key={project.name}
            className="flex items-center justify-between gap-4 py-4">
            <span className="grid gap-1">
              <span className="text-body text-ink">{project.name}</span>
              <span className="text-small text-muted-ink">{project.owner}</span>
            </span>
            <span className="text-small text-muted-ink">{project.state}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Run
          page={page}
          total={total}
          onPage={setPage}
          label="Pages of the project list, in use"
          className="justify-center"
        />
      </div>
    </Section>
  );
};
