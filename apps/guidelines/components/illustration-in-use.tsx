import { Phone } from "@pcx.agency/design-system/illustration/phone";

import { StripSection } from "./section";

// An illustration in use: the opening of a section of a website, at its real size, with a
// large heading and a sentence beside the drawing. The words open the section of a service, as
// on the agency website. No grid lies under the drawing: the square
// grid of the devices fights the isometric one. On a phone the words stand over the drawing.
export const IllustrationInUse = function IllustrationInUse() {
  return (
    <StripSection id="in-use" title="In use" note="The opening of a section">
      <div className="rule grid grid-cols-2 items-stretch max-tablet:block">
        <div className="flex flex-col justify-center px-frame-padding py-16 max-tablet:pt-10 max-tablet:pb-8">
          {/* The display style is sized by the width of this block, so the heading is as large
              on every screen as the block allows. */}
          <div className="@container max-w-[520px]">
            <h3 className="text-display text-ink">Built to Perform</h3>
          </div>
          <p className="mt-8 max-w-[26em] text-lead text-muted-ink">
            A service from PCX that builds or re-engineers a website from its
            foundation, so it holds up on every phone as the business grows.
          </p>
        </div>
        <div className="flex items-center border-l border-line px-frame-padding py-12 max-tablet:border-t max-tablet:border-l-0">
          <Phone
            title="A phone on its platform"
            className="mx-auto max-w-[640px]"
          />
        </div>
      </div>
    </StripSection>
  );
};
