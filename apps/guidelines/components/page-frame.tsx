import { buttonVariants } from "@pcx.agency/design-system/components/button";
import { Fragment } from "react";
import type { ReactNode } from "react";

import { PageFoot } from "./page-foot";
import { PageSteps } from "./page-steps";
import type { PageLink, PagePath } from "./pages";
import { TopBar } from "./top-bar";

type PageFrameProps = {
  // The page shown, marked as current in the bar. The page for a wrong address gives none.
  current?: PagePath;
  // Every section the page renders, in its order, each named as it is titled.
  links: readonly PageLink[];
  // The blocks of the page, from its opening to its last section. The foot follows them.
  children: ReactNode;
};

// What every page stands in: a link that skips to the content for the keyboard, the bar, the
// column of the content, the pages before and after it, and the foot. A page gives only its
// sections, so no page types its frame by hand.
export const PageFrame = function PageFrame({
  current,
  links,
  children,
}: PageFrameProps) {
  return (
    <Fragment>
      {/* The skip link stands out of the flow, above the top of the page, until the keyboard
          reaches it. Its holder takes the place, since the button keeps its own position for its
          touch target. */}
      <div className="absolute -top-16 left-4 z-30 focus-within:top-3">
        <a
          className={buttonVariants({ color: "ink", size: "small" })}
          href="#main">
          Skip to the content
        </a>
      </div>
      <TopBar current={current} links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        {children}
        <PageSteps />
        <PageFoot />
      </main>
    </Fragment>
  );
};
