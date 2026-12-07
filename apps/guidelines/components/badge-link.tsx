import { Badge } from "@pcx-agency/design-system/components/badge";

import { badgeLooks } from "./badge-data";
import { CopyButton } from "./copy-button";
import { Section } from "./section";

// The badge as a link and as a button, in each look. A link or a button answers the pointer
// with a field, and the keyboard with the focus outline.
export const BadgeLink = function BadgeLink() {
  return (
    <Section
      id="link"
      title="As a link"
      text="With render, the badge becomes a link or a button. Only then does it answer the pointer and the keyboard."
      isFlush>
      <div className="grid grow grid-cols-3 max-narrow:grid-cols-1">
        {badgeLooks.map((look, index) => (
          <article
            key={look.key}
            className={`border-line px-frame-padding py-14 max-tablet:py-9 ${index === 0 ? "" : "border-l max-narrow:border-t max-narrow:border-l-0"}`}>
            <div className="flex h-12 flex-wrap items-end gap-3">
              <Badge
                color="electric-blue"
                variant={look.key}
                // The badge puts its text into the link it renders.
                // eslint-disable-next-line jsx-a11y/anchor-has-content
                render={<a href="#link" />}>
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
              <CopyButton code={`variant="${look.key}"`} align="start" />
            </div>
            <p className="mt-4 text-small text-muted-ink">
              {look.key === "outline" && "A field of the ink at 10 percent."}
              {look.key === "soft" && "A field of the ink at 16 percent."}
              {look.key === "solid" && "The strong fill of the color."}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
};
