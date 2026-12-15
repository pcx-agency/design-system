import { Badge } from "@pcx.agency/design-system/components/badge";
import { badgeMeasures as measures } from "@pcx.agency/design-system/measures/badge";

import { badgeLooks } from "./badge-data";
import { CopyButton } from "./copy-button";
import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

// The badge as a link and as a button, in each look. A link or a button answers the pointer
// with a field, and the keyboard with the focus outline.
export const BadgeLink = function BadgeLink() {
  return (
    <Section
      id="link"
      title="As a link"
      text="With render, the badge becomes a link, as the first one of each column does, or a button, as the second does. Only then does it answer the pointer and the keyboard."
      isFlush>
      <div className={`grow ${threeCells}`}>
        {badgeLooks.map((look, index) => (
          <article
            key={look.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div className="flex h-12 flex-wrap items-center gap-3">
              <Badge
                color="electric-blue"
                variant={look.key}
                // The badge puts its text into the link it renders.
                // eslint-disable-next-line jsx-a11y/anchor-has-content
                render={<a href="#in-use" />}>
                Open drafts
              </Badge>
              <Badge
                color="electric-blue"
                variant={look.key}
                render={<button type="button" />}>
                Clear filter
              </Badge>
            </div>
            <h3 className="mt-8 text-heading text-ink">{look.name}</h3>
            <div className="mt-1 flex">
              <CopyButton
                code={`variant="${look.key}"`}
                align="start"
                isWrapping
              />
            </div>
            <p className="mt-4 text-reading text-pretty text-muted-ink">
              {look.key === "outline" &&
                `Under the pointer, a field of the ink at ${measures.washes.quiet} percent fills the line.`}
              {look.key === "soft" &&
                `Under the pointer, the field grows to the ink at ${measures.washes.strong} percent.`}
              {look.key === "solid" &&
                "Under the pointer, the fill moves to the strong shade of its color."}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
};
