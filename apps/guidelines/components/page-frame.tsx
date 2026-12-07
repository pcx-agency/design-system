import { Fragment } from "react";
import type { ReactNode } from "react";

import { PageFoot } from "./page-foot";
import { TopBar } from "./top-bar";
import type { PageLink, PagePath } from "./top-bar";

type PageFrameProps = {
  // The page shown, marked as current in the bar.
  current: PagePath;
  // Every section the page renders, in its order, each named as it is titled.
  links: readonly PageLink[];
  // The blocks of the page, from its opening to its last section. The foot follows them.
  children: ReactNode;
};

// What every page stands in: a link that skips to the content for the keyboard, the bar, the
// column of the content and the foot. A page gives only its sections, so no page types its
// frame by hand.
export const PageFrame = function PageFrame({
  current,
  links,
  children,
}: PageFrameProps) {
  return (
    <Fragment>
      <a
        className="absolute -top-16 left-4 z-30 rounded-control bg-ink px-3 py-2 font-semi-bold text-ground focus:top-3"
        href="#main">
        Skip to the content
      </a>
      <TopBar current={current} links={links} />
      <main
        id="main"
        className="frame-margins mx-auto max-w-frame px-frame-margin">
        {children}
        <PageFoot />
      </main>
    </Fragment>
  );
};
