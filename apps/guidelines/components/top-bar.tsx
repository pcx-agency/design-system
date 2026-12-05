import { Logo } from "./logo";
import { ThemeSwitch } from "./theme-switch";

export type PageLink = { id: string; name: string };

// The pages of the guidelines, in their order.
const pages = [
  { path: "/color", name: "Color" },
  { path: "/typography", name: "Typography" },
] as const;

export type PagePath = (typeof pages)[number]["path"];

type TopBarProps = {
  // The page shown, marked as current among the pages.
  current: PagePath;
  // The sections of this page, linked in the middle of the bar.
  links: readonly PageLink[];
};

export const TopBar = function TopBar({ current, links }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ground/82 backdrop-blur-[14px]">
      <div className="mx-auto flex h-(--bar) max-w-[1280px] items-center gap-5 px-[calc(var(--gutter)+var(--pad))] max-phone:gap-3 max-tiny:gap-2">
        <a className="inline-flex text-ink" href="#top">
          <Logo label="PCX" className="h-[22px]" />
        </a>
        <div className="flex items-center gap-2.5 border-l border-line pl-5 text-small font-medium whitespace-nowrap text-muted-ink max-phone:gap-2 max-phone:pl-3 max-tiny:border-l-0 max-tiny:pl-0">
          <span className="max-phone:hidden">Brand guidelines</span>
          <i
            className="text-muted-ink/60 not-italic max-phone:hidden"
            aria-hidden="true">
            /
          </i>
          <nav className="flex gap-3 max-phone:gap-2" aria-label="Pages">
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
        </div>
        <nav
          className="ml-auto flex gap-1 max-laptop:hidden"
          aria-label="On this page">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="rounded-full px-3 py-1.5 text-small font-medium text-muted-ink transition-colors duration-140 hover:bg-muted-ink/10 hover:text-ink">
              {link.name}
            </a>
          ))}
        </nav>
        <ThemeSwitch />
      </div>
    </header>
  );
};
