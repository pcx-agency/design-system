"use client";

import {
  PaginationLink,
  PaginationNext,
} from "@pcx-agency/design-system/components/pagination";
import type { ReactNode } from "react";

import { focusHeld } from "./focus-held";
import { statesForPagination } from "./pagination-data";
import { Row } from "./row";
import { sampleAddress, stayOnPage } from "./sample-link";
import { Section } from "./section";

const address = sampleAddress("/projects?page=4");

const controls: Record<string, ReactNode> = {
  rest: (
    <PaginationLink href={address} onClick={stayOnPage}>
      4
    </PaginationLink>
  ),
  // The wash of the ink under the pointer, held on, so the row shows it without a pointer.
  hover: (
    <PaginationLink href={address} className="bg-(color:--button-ink)/10">
      4
    </PaginationLink>
  ),
  current: (
    <PaginationLink href={address} isActive>
      4
    </PaginationLink>
  ),
  focus: (
    <PaginationLink href={address} className={focusHeld}>
      4
    </PaginationLink>
  ),
  disabled: <PaginationNext />,
};

// What a link shows at rest, under the pointer, as the current page, from the keyboard and
// when it is disabled. The rest row is live, and the others are pictures held in their state,
// so they show without a pointer or the keyboard.
export const PaginationStates = function PaginationStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What a link shows at rest, under the pointer, as the current page, from the keyboard, and when it has no address to lead to.">
      <ul className="dash-between">
        {statesForPagination.map((state) => (
          <Row
            key={state.key}
            width="large"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== "rest"}>
            {controls[state.key]}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
