import { Logo, heights } from "./logo";
import { ThemeSwitch } from "./theme-switch";
import { TopBarMenu } from "./top-bar-menu";

export type PageLink = { id: string; name: string };

// The pages of the guidelines, in their order.
const pages = [
  { path: "/color", name: "Color" },
  { path: "/typography", name: "Typography" },
  { path: "/layout", name: "Layout" },
  { path: "/devices", name: "Devices" },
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
          className="transition-colors duration-motion hover:text-ink aria-[current=page]:font-semi-bold aria-[current=page]:text-ink">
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

// The bar stays in view. From the tablet width up it names the guidelines and links the pages.
// From the broad width up it also links the sections of the page. There the name of the
// guidelines gives its room to them, because the five pages, the name and the sections of the
// longest page don't fit in the frame together. The kicker of every page still names the
// guidelines. Below the broad width the sections live in the menu at the end of the bar, and
// below the tablet width the pages do too.
// A section link never breaks onto a second line. Its padding is 8 pixels, so the eight
// sections of the Menu page leave air between them and the pages.
export const TopBar = function TopBar({ current, links }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground/82 backdrop-blur-[14px]">
      <div className="mx-auto flex h-frame-bar max-w-frame items-center gap-5 px-[calc(var(--frame-margin)+var(--frame-padding))]">
        <a className="inline-flex text-ink" href="#top">
          <Logo label="PCX" heightInLine={heights.topBar} />
        </a>
        <div
          className={`flex items-center gap-2.5 border-l border-line pl-5 max-tablet:hidden ${quietText}`}>
          <span className="broad:hidden">Brand guidelines</span>
          <i
            className="text-muted-ink/60 not-italic broad:hidden"
            aria-hidden="true">
            /
          </i>
          <PageLinks current={current} className="flex gap-3" />
        </div>
        <nav
          className="ml-auto flex gap-1 max-broad:hidden"
          aria-label="On this page">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-pill px-2 py-1.5 text-small font-medium whitespace-nowrap text-muted-ink transition-colors duration-motion hover:bg-muted-ink/quiet hover:text-ink">
              {link.name}
            </a>
          ))}
        </nav>
        <ThemeSwitch />
        {/* Where the section links are hidden, a menu holds them and the pages. */}
        <TopBarMenu
          pages={pages.map((page) => ({ href: page.path, name: page.name }))}
          currentHref={current}
          sections={links.map((link) => ({
            href: `#${link.id}`,
            name: link.name,
          }))}
        />
      </div>
    </header>
  );
};
