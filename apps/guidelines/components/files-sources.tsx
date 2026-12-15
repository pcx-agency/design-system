import { Badge } from "@pcx.agency/design-system/components/badge";
import { buttonVariants } from "@pcx.agency/design-system/components/button";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import Link from "next/link";

import { FileCard } from "./files-card";
import { lucideAddress } from "./iconography-data";
import { Section } from "./section";

const classesForLink = buttonVariants({
  color: "ink",
  variant: "outline",
  size: "small",
});

type Source = {
  name: string;
  // What it is for, as the end of the line of its name.
  use: string;
  // Where it comes from, and what its license allows.
  from: string;
  status: string;
  isShared: boolean;
  page: { path: string; name: string };
};

// Where the typeface and the icons come from. The files of Gilroy and of the motion icons are
// never shared, here or in the repository, because their licenses forbid passing them on.
const sources: readonly Source[] = [
  {
    name: "Gilroy",
    use: "Every word",
    from: "A commercial typeface by Radomir Tinkov, sold on MyFonts. The design system package gives the font rules, and a project adds the licensed files itself, since the license forbids passing them on.",
    status: "Licensed, not shared",
    isShared: false,
    page: { path: "/typography", name: "Typography" },
  },
  {
    name: "JetBrains Mono",
    use: "Every piece of code",
    from: "An open typeface by JetBrains. The design system package installs it from Fontsource, so a project that uses the package has it already.",
    status: "Open, in the package",
    isShared: true,
    page: { path: "/typography", name: "Typography" },
  },
  {
    name: "Lucide",
    use: "Every icon inside a part",
    from: `An open set of icons, at ${lucideAddress.replace("https://", "")}. The design system package takes the icons of its parts from it, so a project draws none by hand.`,
    status: "Open, in the package",
    isShared: true,
    page: { path: "/iconography", name: "Iconography" },
  },
  {
    name: "Iconly Pro",
    use: "Large and moving icons",
    from: "Large and motion icons from Iconly Pro, in its Light style. Its license forbids passing the files on, so neither this page nor the repository holds one.",
    status: "Licensed, not shared",
    isShared: false,
    page: { path: "/iconography#motion", name: "Iconography" },
  },
];

// The typeface and the icons, in the card of the page, two to a row: the license of each over
// its name, what it is for at the end of the line, where it comes from, and at the foot a link
// to the page that shows it at work.
export const FilesSources = function FilesSources() {
  return (
    <Section
      id="typeface-and-icons"
      title="Typeface and icons"
      text="Where the type and the icons come from. Two are licensed, and their files are never shared."
      isFlush>
      <ul className="grid grow grid-cols-2 gap-px bg-line max-phone:grid-cols-1">
        {sources.map((source) => (
          <FileCard
            key={source.name}
            badge={
              <Badge
                point
                size="large"
                color={source.isShared ? "electric-blue" : "digital-pink"}>
                {source.status}
              </Badge>
            }
            name={source.name}
            detail={source.use}
            text={source.from}
            action={
              <Link href={source.page.path} className={classesForLink}>
                {source.page.name}
                <IconChevron data-icon="inline-end" aria-hidden="true" />
              </Link>
            }
          />
        ))}
      </ul>
    </Section>
  );
};
