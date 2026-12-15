"use client";

import { useEffect, useState } from "react";

import type { PageLink } from "./pages";
import { sectionInView } from "./section-in-view";

type SectionLinksProps = {
  links: readonly PageLink[];
  // The look of a link of the bar.
  className: string;
};

// The sections of the page, linked in the bar. The link of the section in view is marked as
// the current place, in the ink, so a person sees where they are on a long page.
export const SectionLinks = function SectionLinks({
  links,
  className,
}: SectionLinksProps) {
  const [current, setCurrent] = useState<string | undefined>(undefined);
  useEffect(() => {
    const sections = links.flatMap((link) => {
      const section = document.getElementById(link.id);
      return section === null ? [] : [section];
    });
    const order = sections.map((section) => section.id);
    const inBand = new Set<string>();
    // A section is in view once its top passes the upper third of the window.
    const observer = new IntersectionObserver(
      (entries) => {
        const changes = entries.map((entry) => ({
          id: entry.target.id,
          isInBand: entry.isIntersecting,
        }));
        const inView = sectionInView(order, inBand, changes, undefined);
        if (inView !== undefined) setCurrent(inView);
      },
      { rootMargin: "0px 0px -66% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [links]);
  return (
    <nav
      className="ml-auto flex gap-0.5 max-broad:hidden"
      aria-label="On this page">
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          aria-current={link.id === current ? "location" : undefined}
          className={`${className} aria-[current=location]:text-ink`}>
          {link.name}
        </a>
      ))}
    </nav>
  );
};
