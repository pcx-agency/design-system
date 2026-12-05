import { color } from "@pcx-agency/design-system/color";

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
            className={`rounded-[9px] inner-ring ${entry.isRole ? "hatch-neutral" : ""}`}
            style={{
              flex: `${entry.share} 1 0`,
              ...(entry.isRole ? {} : { backgroundColor: entry.css }),
            }}
          />
        ))}
      </div>
      <ul className="mt-7">
        {usageRatio.map((entry) => (
          <li
            key={entry.name}
            className="grid min-h-[46px] grid-cols-[12px_minmax(0,1fr)_72px] items-center gap-x-3.5 dash-top">
            <i
              className="size-3 rounded-[3px] inner-ring"
              style={{ backgroundColor: entry.css }}
            />
            <strong className="text-[15px] leading-[22px] font-medium text-ink">
              {entry.name}
            </strong>
            <span className="text-right text-[22px] leading-7 font-bold tracking-[-0.03em] text-ink">
              {entry.share}%
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
};
