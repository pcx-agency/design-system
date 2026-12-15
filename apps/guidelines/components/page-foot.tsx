import { textClasses } from "@pcx.agency/design-system/classes/text";

import { contactAddress } from "./contact";
import { Logo, heights } from "./logo";

// The foot of every page: the mark, and where to write to PCX. The address is a link that opens
// an email, as high as a press on a touch screen.
export const PageFoot = function PageFoot() {
  return (
    <footer className="rule flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-frame-padding py-5">
      <Logo heightInLine={heights.foot} className="text-muted-ink" />
      <a
        href={`mailto:${contactAddress}`}
        className={`${textClasses.link} inline-flex min-h-11 items-center text-note outline-focus focus-visible:outline-(length:--line-strong) focus-visible:outline-offset-focus`}>
        {contactAddress}
      </a>
    </footer>
  );
};
