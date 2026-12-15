import Link from "next/link";

import { Logo, heights } from "./logo";
import { halves } from "./pages";
import type { PageLink, PagePath } from "./pages";
import { SectionLinks } from "./section-links";
import { ThemeSwitch } from "./theme-switch";
import { PagesMenu, TopBarMenu } from "./top-bar-menu";

// The logo leads to the first page of the guidelines.
const [{ path: home }] = halves[0].pages;

type TopBarProps = {
  // The page shown, marked as current among the pages. A page outside the guidelines, such
  // as the page for a wrong address, gives none.
  current?: PagePath;
  // The sections of this page, linked in the middle of the bar.
  links: readonly PageLink[];
};

// A link of the bar: a quiet pill, in the ink when it leads to the page shown.
const barLink =
  "rounded-pill px-2 py-1.5 text-small font-medium whitespace-nowrap text-muted-ink transition-colors duration-motion hover:bg-muted-ink/quiet hover:text-ink";
const currentLook =
  "aria-[current=page]:font-semi-bold aria-[current=page]:text-ink data-current:font-semi-bold data-current:text-ink";

// The bar stays in view. From the tablet width up it links the two halves of the guidelines:
// a half with several pages opens a menu of them, and a half with one page links that page.
// The bar holds no list of every page, because the pages of the brand half alone are wider
// than the frame has room for beside the sections of the longest page. The kicker of every
// page names the guidelines, so the bar does not.
// From the broad width up the bar also links the sections of the page. Below it the sections
// live in the menu at the end of the bar, and below the tablet width the pages do too.
// A section link never breaks onto a second line.
export const TopBar = function TopBar({ current, links }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground/82 backdrop-blur-[14px] print:hidden">
      <div className="mx-auto flex h-frame-bar max-w-frame items-center gap-5 px-[calc(var(--frame-margin)+var(--frame-padding))]">
        <Link
          className="inline-flex min-h-11 items-center text-ink"
          href={home}>
          <Logo label="PCX" heightInLine={heights.topBar} />
        </Link>
        <nav
          className="flex items-center gap-1 border-l border-line pl-3 max-tablet:hidden"
          aria-label="Pages">
          {halves.map((half) => {
            const [only] = half.pages;
            return half.pages.length > 1 ? (
              <PagesMenu
                key={half.key}
                name={half.name}
                pages={half.pages.map((page) => ({
                  href: page.path,
                  name: page.name,
                }))}
                currentHref={current ?? ""}
                className={`${barLink} ${currentLook}`}
              />
            ) : (
              <Link
                key={half.key}
                href={only.path}
                aria-current={only.path === current ? "page" : undefined}
                className={`${barLink} ${currentLook}`}>
                {only.name}
              </Link>
            );
          })}
        </nav>
        <SectionLinks links={links} className={barLink} />
        <ThemeSwitch />
        {/* Where the section links are hidden, a menu holds them and the pages. */}
        <TopBarMenu
          halves={halves.map((half) => ({
            name: half.name,
            pages: half.pages.map((page) => ({
              href: page.path,
              name: page.name,
            })),
          }))}
          currentHref={current ?? ""}
          sections={links.map((link) => ({
            href: `#${link.id}`,
            name: link.name,
          }))}
        />
      </div>
    </header>
  );
};
