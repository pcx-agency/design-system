import {
  IconCalendar,
  IconFile,
  IconGlobe,
  IconNewPage,
  IconPicture,
  IconSearch,
} from "@pcx-agency/design-system/components/icons";
import { Fragment } from "react";

import {
  iconographyFacts,
  lucideAddress,
  openingClass,
} from "./iconography-data";
import { Highlight, Opening } from "./opening";

// The six icons of the figure, all from the package.
const figureIcons = [
  IconSearch,
  IconFile,
  IconNewPage,
  IconPicture,
  IconCalendar,
  IconGlobe,
] as const;

// The long title takes a row of its own, as on the Typography and Devices pages. The figure is
// one quiet row of six icons at the large size, in the ink, and nothing else. The link to Lucide
// is the highlight of the lead, as on the other pages.
export const IconographyOpening = function IconographyOpening() {
  return (
    <Opening
      title="Iconography"
      lead={
        <Fragment>
          The design system takes its still icons from{" "}
          <a
            href={lucideAddress}
            className="relative after:absolute after:inset-x-0 after:-inset-y-2.5">
            <Highlight>Lucide</Highlight>
          </a>{" "}
          and the few that move from Iconly, and this page fixes their size,
          their line, their color and their motion.
        </Fragment>
      }
      facts={iconographyFacts}
      figure={
        <figure className="col-start-2 flex items-center justify-center gap-10 border-t border-l border-line px-frame-padding py-10 text-ink max-tablet:border-l-0 max-tablet:py-12 max-phone:gap-7">
          {figureIcons.map((Icon) => (
            <Icon key={Icon.name} className={openingClass} />
          ))}
        </figure>
      }
    />
  );
};
