import { color } from "@pcx.agency/design-system/color";

import { Section, Tag } from "./section";

const { usageRatio } = color;

const description = usageRatio
  .map((entry) => `${entry.name} ${entry.share}%`)
  .join(", ");

export const UsageRatio = function UsageRatio() {
  return (
    <Section
      id="usage-ratio"
      title="Usage ratio"
      text="The share of each color in a typical view. Neutrals lead, and yellow stays rare."
      head={<Tag>Proposed</Tag>}>
      <div className="flex h-16 gap-1" role="img" aria-label={description}>
        {usageRatio.map((entry) => (
          <span
            key={entry.name}
            className={`rounded-control inner-ring ${entry.isRole ? "hatch-neutral" : ""}`}
            style={{
              flexGrow: entry.share,
              flexShrink: 1,
              flexBasis: 0,
              ...(entry.isRole ? {} : { backgroundColor: entry.css }),
            }}
          />
        ))}
      </div>
      <ul className="mt-4 dash-between">
        {usageRatio.map((entry) => (
          <li
            key={entry.name}
            className="grid min-h-[46px] grid-cols-[12px_minmax(0,1fr)_72px] items-center gap-x-3.5">
            <i
              className="size-3 rounded-control inner-ring"
              style={{ backgroundColor: entry.css }}
            />
            <strong className="text-small font-medium text-ink">
              {entry.name}
            </strong>
            <span className="text-right text-heading numeral text-ink">
              {entry.share}%
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
};
