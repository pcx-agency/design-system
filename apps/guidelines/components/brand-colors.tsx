import { color } from "@pcx-agency/design-system/color";
import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";

// Lines between the chips: four columns, then two below the narrow width.
const chipBorders = [
  "border-l-0",
  "border-l",
  "border-l max-narrow:border-l-0 max-narrow:border-t",
  "border-l max-narrow:border-t",
];

type FactProps = { term: string; children: ReactNode };

const Fact = function Fact({ term, children }: FactProps) {
  return (
    <div className="flex min-h-[38px] items-center justify-between gap-3 dash-top max-wide:grid max-wide:gap-0.5 max-wide:py-[9px]">
      <dt className="label">{term}</dt>
      {children}
    </div>
  );
};

const valueText =
  "text-right text-sm/5 font-medium text-soft-ink max-wide:text-left";

export const Chips = function Chips() {
  return (
    <section
      id="brand-colors"
      className="rule"
      aria-labelledby="brand-colors-title">
      <div className="flex h-14 items-center justify-between gap-4 px-(--pad)">
        <h2 id="brand-colors-title" className="label text-action">
          Brand colors
        </h2>
        <p className="label max-phone:hidden">The codes never change</p>
      </div>
      <div className="rule grid grid-cols-4 max-narrow:grid-cols-2">
        {color.brands.map((brand, index) => (
          <article
            key={brand.key}
            className={`border-line px-5 pt-5 pb-7 max-tablet:px-3.5 max-tablet:pt-3.5 max-tablet:pb-[22px] ${chipBorders[index] ?? ""}`}>
            <div
              className="h-80 rounded-2xl inner-ring max-tablet:h-52 max-phone:h-34 max-phone:rounded-xl"
              style={{ backgroundColor: brand.css }}
            />
            <h3 className="mt-6 text-[22px] leading-7 font-bold tracking-[-0.02em] text-ink max-tablet:mt-[18px] max-tablet:text-lg max-tablet:leading-6">
              {brand.name}
            </h3>
            <dl className="mt-3.5">
              <Fact term="Hex">
                <dd className={valueText}>
                  <CopyButton code={brand.code} />
                </dd>
              </Fact>
              <Fact term="Token">
                <dd className="text-right font-mono text-[13px]/5 font-medium tracking-[0.02em] text-soft-ink max-wide:text-left max-wide:text-[12px] max-wide:tracking-normal max-wide:whitespace-nowrap max-phone:text-[11px] max-tiny:wrap-anywhere max-tiny:whitespace-normal">
                  {brand.token}
                </dd>
              </Fact>
              <Fact term="Rank">
                <dd className={valueText}>{brand.rank}</dd>
              </Fact>
              <Fact term="Role">
                <dd className={valueText}>{brand.role}</dd>
              </Fact>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
};
