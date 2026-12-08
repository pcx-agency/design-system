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

import { inWords } from "./opening-facts";
import { readoutForPagination } from "./pagination-data";
import { Readouts } from "./readout";
import { sampleAddress, stayOnPage } from "./sample-link";
import { Section } from "./section";

const total = 6;

// The page a link leads to, in words, or that it leads nowhere at an end of the list.
const pageInWords = function pageInWords(target: number) {
  return target >= 1 && target <= total
    ? `Page ${inWords(target).toLowerCase()}`
    : "None";
};

// Previous and next only, for a list with no page numbers to show. Below the phone width the
// word hides, and the link keeps its name from its label. The read-out says where the person
// is and where each link leads, so the ends of the list show: there a link leads nowhere.
// A screen reader hears only the current page when it changes. The two others follow from it,
// and three values read in a row with no label would tell a listener nothing.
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
          {
            label: "Previous leads to",
            value: pageInWords(page - 1),
            isSilent: true,
          },
          {
            label: "Next leads to",
            value: pageInWords(page + 1),
            isSilent: true,
          },
        ]}
      />
    </Section>
  );
};
