import { Badge } from "@pcx.agency/design-system/components/badge";
import { MarkerPhrase } from "@pcx.agency/design-system/components/marker";

import { CopyTextButton } from "./copy-text-button";
import { founder, writers } from "./pcx-people";

// The accepted paragraph about PCX, word for word. It is the text the button copies.
const paragraph = `PCX is a web engineering agency. It reviews, builds, and re-engineers websites and web applications for business owners who sell online, and it diagnoses before it re-engineers. PCX grew out of PalestinianCauses, an initiative that ${founder.name}, ${writers[0].name} and ${writers[1].name} started in 2024 to document the Palestinian story. PalestinianCauses continues as a project under PCX.`;

// The paragraph about PCX as the one object of the block: set large over the full width,
// with its two key phrases and the names of the three who started it under the highlight, and
// under it the button that copies it.
export const CoreAbout = function CoreAbout() {
  return (
    <section id="about" className="rule" aria-labelledby="about-title">
      <div className="px-frame-padding pt-14 pb-12 max-tablet:pt-10 max-tablet:pb-9">
        <h2 id="about-title" className="text-title text-ink">
          About PCX
        </h2>
      </div>
      <div className="border-t border-line px-frame-padding pt-12 pb-16 max-tablet:pt-9 max-tablet:pb-11">
        <p>
          <Badge point color="deep-tech-purple">
            Copy it as it is
          </Badge>
        </p>
        <p className="mt-8 max-w-[28em] text-[clamp(24px,3.2vw,46px)] leading-[1.55] font-bold tracking-[-0.04em] text-pretty text-ink">
          PCX is a{" "}
          <MarkerPhrase
            color="deep-tech-purple"
            marked="web engineering agency"
            after=". It reviews, builds, and re-engineers websites and web applications for business owners who sell online, and it "
          />
          {/* A hyphen that never breaks, so the phrase never splits at "re-". */}
          <MarkerPhrase
            color="innovation-yellow"
            marked="diagnoses before it re‑engineers"
            after=". PCX grew out of PalestinianCauses, an initiative that "
          />
          {/* The three who started it, each name under the highlight. */}
          <MarkerPhrase color="digital-pink" marked={founder.name} after=", " />
          <MarkerPhrase
            color="digital-pink"
            marked={writers[0].name}
            after=" and "
          />
          <MarkerPhrase
            color="digital-pink"
            marked={writers[1].name}
            after=" started in 2024 to document the Palestinian story. PalestinianCauses continues as a project under PCX."
          />
        </p>
        <p className="mt-12 max-tablet:mt-9">
          <CopyTextButton text={paragraph} label="Copy the paragraph" />
        </p>
      </div>
    </section>
  );
};
