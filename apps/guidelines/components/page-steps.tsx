"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { pageOrder } from "./page-order";
import type { PageInOrder } from "./page-order";

type StepProps = {
  page: PageInOrder | undefined;
  label: string;
  isNext: boolean;
};

// One way on: what it leads to, small, over the name of the page. With no page that way, the
// cell stays empty, so the other keeps its side.
const Step = function Step({ page, label, isNext }: StepProps) {
  const side = isNext ? "items-end text-end" : "items-start";
  if (page === undefined) return <div aria-hidden="true" />;
  return (
    <Link
      href={page.path}
      rel={isNext ? "next" : "prev"}
      className={`group flex flex-col gap-2 px-frame-padding py-9 outline-focus transition-colors duration-motion focus-visible:outline-(length:--line-strong) focus-visible:-outline-offset-4 max-phone:py-7 ${side}`}>
      <span className="label">{label}</span>
      <span className="text-heading text-ink underline decoration-transparent underline-offset-4 transition-colors duration-motion group-hover:decoration-highlight">
        {page.name}
      </span>
    </Link>
  );
};

// The way on from a page: the page before it and the page after it, in reading order, so the
// end of every page leads somewhere. The row takes the columns of a section, so its line meets
// the line of the label column above it. Where sections stack, the two halve the row.
export const PageSteps = function PageSteps() {
  const path = usePathname();
  const index = pageOrder.findIndex((page) => page.path === path);
  if (index === -1) return null;
  return (
    <nav
      aria-label="Pages before and after"
      className="rule grid grid-cols-[minmax(264px,2fr)_minmax(0,6fr)] divide-x divide-line max-tablet:grid-cols-2">
      <Step page={pageOrder[index - 1]} label="Previous" isNext={false} />
      <Step page={pageOrder[index + 1]} label="Next" isNext />
    </nav>
  );
};
