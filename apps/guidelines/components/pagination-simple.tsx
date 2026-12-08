"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@pcx-agency/design-system/components/pagination";
import { useState } from "react";
import type { MouseEvent } from "react";

import { readoutForPagination } from "./pagination-data";
import { Readouts } from "./readout";
import { sampleAddress, stayOnPage } from "./sample-link";
import { Section } from "./section";

const total = 6;

// Previous and next only, for a list with no page numbers to show. Below the phone width the
// word hides, and the link keeps its name from its label.
export const PaginationSimple = function PaginationSimple() {
  const [page, setPage] = useState(4);
  const addressOf = (target: number) =>
    sampleAddress(`/projects?page=${target}`);
  // A press stays on the page, and moves to the page the link names.
  const go = (target: number) => (event: MouseEvent<HTMLElement>) => {
    stayOnPage(event);
    setPage(target);
  };

  return (
    <Section
      id="simple"
      title="Simple"
      text="Only previous and next, for a list where the page numbers add nothing. Below the phone width the words hide, and the links keep their names for a screen reader.">
      <Pagination label="Pages of the project list, simple">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={page > 1 ? addressOf(page - 1) : undefined}
              onClick={page > 1 ? go(page - 1) : undefined}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href={page < total ? addressOf(page + 1) : undefined}
              onClick={page < total ? go(page + 1) : undefined}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <Readouts
        layout="beside"
        className="mt-10"
        items={[
          { label: "Current page", value: readoutForPagination(page, total) },
        ]}
      />
    </Section>
  );
};
