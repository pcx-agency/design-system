import { Fragment } from "react";

import { Logo } from "./logo";
import { ThemeSwitch } from "./theme-switch";

export type PageLink = { id: string; name: string };

// The pages of the guidelines, in their order.
const pages = [
  { path: "/color", name: "Color" },
  { path: "/typography", name: "Typography" },
  { path: "/layout", name: "Layout" },
  { path: "/components", name: "Components" },
] as const;

export type PagePath = (typeof pages)[number]["path"];

type PageLinksProps = {
  // The page shown, marked as current among the pages.
  current: PagePath;
  className: string;
};

const PageLinks = function PageLinks({ current, className }: PageLinksProps) {
  return (
    <nav className={className} aria-label="Pages">
      {pages.map((page) => (
        <a
          key={page.path}
          href={page.path}
          aria-current={page.path === current ? "page" : undefined}
          className="transition-colors duration-140 hover:text-ink aria-[current=page]:font-semi-bold aria-[current=page]:text-ink">
          {page.name}
        </a>
      ))}
    </nav>
  );
};

type TopBarProps = {
  // The page shown, marked as current among the pages.
  current: PagePath;
  // The sections of this page, linked in the middle of the bar.
  links: readonly PageLink[];
};

const quietText = "text-small font-medium whitespace-nowrap text-muted-ink";

// The bar stays in view. On a phone the pages don't fit in it, so they stand in a row of
// their own under the bar, and that row scrolls away with the page. On the smallest phones
// the pages spread from edge to edge of that row, so all of them fit.
export const TopBar = function TopBar({ current, links }: TopBarProps) {
  return (
    <Fragment>
      <header className="sticky top-0 z-20 border-b border-line bg-ground/82 backdrop-blur-[14px]">
        <div className="mx-auto flex h-frame-bar max-w-frame items-center gap-5 px-[calc(var(--frame-margin)+var(--frame-padding))]">
          <a className="inline-flex text-ink" href="#top">
            <Logo label="PCX" className="h-[22px]" />
          </a>
          <div
            className={`flex items-center gap-2.5 border-l border-line pl-5 max-phone:hidden ${quietText}`}>
            <span>Brand guidelines</span>
            <i className="text-muted-ink/60 not-italic" aria-hidden="true">
              /
            </i>
            <PageLinks current={current} className="flex gap-3" />
          </div>
          <nav
            className="ml-auto flex gap-1 max-laptop:hidden"
            aria-label="On this page">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-pill px-3 py-1.5 text-small font-medium text-muted-ink transition-colors duration-140 hover:bg-muted-ink/10 hover:text-ink">
                {link.name}
              </a>
            ))}
          </nav>
          <ThemeSwitch />
        </div>
      </header>
      <div className="hidden border-b border-line max-phone:block">
        <PageLinks
          current={current}
          className={`flex h-10 items-center gap-4 px-[calc(var(--frame-margin)+var(--frame-padding))] max-compact:justify-between max-compact:gap-2 ${quietText}`}
        />
      </div>
    </Fragment>
  );
};
