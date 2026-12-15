"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@pcx.agency/design-system/components/pagination";
import type { MouseEvent } from "react";

import { countForPagination, rangeForPagination } from "./pagination-data";
import { sampleAddress, stayOnPage } from "./sample-link";

type RunProps = {
  // The page the person is on, from one.
  page: number;
  // How many pages there are.
  total?: number;
  // What a press on a page does. Without it, the links only stay where they are.
  onPage?: (page: number) => void;
  // The name of the navigation.
  label?: string;
  // Classes for the navigation, which stands at the start of its row unless they say otherwise.
  className?: string;
};

// A run of pages drawn from the page the person is on: previous, the page numbers with their
// ellipses, and next. The first page has no previous, and the last has no next, so those are
// disabled. A press on a link keeps the person where they are, so an example never leaves the
// page.
export const Run = function Run({
  page,
  total = countForPagination,
  onPage,
  label,
  className = "justify-start",
}: RunProps) {
  // A press on a link of the run stays on the page, and moves the run when there is a caller.
  const go = (target: number) => (event: MouseEvent<HTMLElement>) => {
    stayOnPage(event);
    onPage?.(target);
  };
  const addressOf = (target: number) =>
    sampleAddress(`/projects?page=${target}`);

  return (
    <Pagination label={label} className={className}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={page > 1 ? addressOf(page - 1) : undefined}
            onClick={page > 1 ? go(page - 1) : undefined}
          />
        </PaginationItem>
        {rangeForPagination(page, total).map((place, index) => (
          <PaginationItem key={place ?? `gap-${index}`}>
            {place === null ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={addressOf(place)}
                isActive={place === page}
                onClick={go(place)}>
                {place}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href={page < total ? addressOf(page + 1) : undefined}
            onClick={page < total ? go(page + 1) : undefined}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
