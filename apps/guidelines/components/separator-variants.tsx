import { Separator } from "@pcx-agency/design-system/components/separator";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { separatorLooks } from "./separator-data";

// Lines between the cells: three columns, then one below the narrow width.
const bordersBetween = [
  "",
  "border-l max-narrow:border-t max-narrow:border-l-0",
  "border-l max-narrow:border-t max-narrow:border-l-0",
];

// The words the vertical separators stand between.
const actions = ["Save", "Share", "Archive"];

// Each look in both directions, one cell for each look. The horizontal one stands between
// two lines of text. The vertical one stands between actions in a row, and takes the height of
// that row.
export const SeparatorVariants = function SeparatorVariants() {
  return (
    <Section
      id="separator"
      title="Separator"
      text={`${inWords(separatorLooks.length)} looks, each one horizontal and vertical. The parent sets the space around a separator.`}
      isFlush>
      <div className="grid grow grid-cols-3 max-narrow:grid-cols-1">
        {separatorLooks.map((look, index) => (
          <article
            key={look.key}
            className={`border-line px-frame-padding py-14 max-tablet:py-9 ${bordersBetween[index] ?? ""}`}>
            <div className="grid gap-3 text-sub-heading text-ink">
              <p>Start a project</p>
              <Separator variant={look.key} />
              <p>Open the files</p>
            </div>
            <div className="mt-10 flex items-stretch gap-2 text-small text-ink wide:gap-4 wide:text-sub-heading">
              {actions.map((action, position) => (
                <div key={action} className="contents">
                  {position > 0 && (
                    <Separator orientation="vertical" variant={look.key} />
                  )}
                  <p>{action}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-8 text-heading text-ink">{look.name}</h3>
            <div className="mt-1 flex">
              <CopyButton code={`variant="${look.key}"`} align="start" />
            </div>
            <p className="mt-4 text-small text-muted-ink">{look.description}</p>
            <p className="mt-2 text-small text-muted-ink">Role: {look.role}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};
