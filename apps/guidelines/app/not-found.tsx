import { buttonVariants } from "@pcx.agency/design-system/components/button";
import type { Metadata } from "next";
import Link from "next/link";

import { PageFrame } from "../components/page-frame";

export const metadata: Metadata = {
  title: "Page not found",
};

// The page for an address that leads to no page: the frame of every page, what happened, and
// the two ways back in, the first page of each half.
const PageNotFound = function PageNotFound() {
  return (
    <PageFrame links={[]}>
      <section className="px-frame-padding pt-22 pb-24 max-tablet:pt-16 max-tablet:pb-16">
        {/* The display style is sized by the width of this block, as in every opening. */}
        <div className="@container">
          <h1 className="-ml-[0.05em] text-display text-balance text-ink">
            Page not found
          </h1>
        </div>
        <p className="mt-9 max-w-measure text-lead text-muted-ink">
          No page of the guidelines stands at this address.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/components"
            className={buttonVariants({ variant: "ghost", color: "ink" })}>
            Every part
          </Link>
          <Link href="/brand-core" className={buttonVariants()}>
            Brand core
          </Link>
        </div>
      </section>
    </PageFrame>
  );
};

export default PageNotFound;
