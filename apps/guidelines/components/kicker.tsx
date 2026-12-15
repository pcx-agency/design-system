"use client";

import { color } from "@pcx.agency/design-system/color";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { halves } from "./pages";

const [guidelinesHalf] = halves;
const partsPath = "/components";

// The name over the title of each half: the brand half is the guidelines of the brand, the
// other half is the design system.
const kickerWords = function kickerWords(path: string): string {
  return guidelinesHalf.pages.some((page) => page.path === path)
    ? "Brand guidelines"
    : "Design system";
};

// The line over the title: a dot of each brand color, then the half the page belongs to. On
// the page of a part it is the way back to the list of every part, and it takes a press of 44
// pixels on a touch screen, as the parts do.
export const Kicker = function Kicker() {
  const path = usePathname();
  const isPart = path.startsWith(`${partsPath}/`);
  return (
    <p className="flex items-center gap-3 label text-soft-ink">
      <span className="inline-flex gap-0.5" aria-hidden="true">
        {color.brands.map((brand) => (
          <i
            key={brand.key}
            className="size-2.5 rounded-full inner-ring"
            style={{ backgroundColor: brand.css }}
          />
        ))}
      </span>
      {isPart ? (
        <Link
          href={partsPath}
          className="relative inline-flex items-center gap-1 transition-colors duration-motion hover:text-ink pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:min-h-11 pointer-coarse:after:-translate-y-1/2">
          <IconChevron className="size-4 rotate-180" />
          Components
        </Link>
      ) : (
        kickerWords(path)
      )}
    </p>
  );
};
