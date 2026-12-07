"use client";

import type { BadgeProps } from "@pcx-agency/design-system/components/badge";

import { badgeSizes } from "./badge-data";
import { ReadingBadge, useHeightReading } from "./badge-measured";
import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";

// Lines between the cells: two columns, then one below the narrow width.
const bordersBetween = [
  "",
  "border-l max-narrow:border-t max-narrow:border-l-0",
];

const cell = "border-line px-frame-padding py-14 max-tablet:py-9";

type SizeBoxProps = {
  size: NonNullable<BadgeProps["size"]>;
  name: string;
  description: string;
  border: string;
};

// One size: the badge without a point and with one, on the same line, and the height the
// browser draws.
const SizeCell = function SizeCell({
  size,
  name,
  description,
  border,
}: SizeBoxProps) {
  const { height, setHeight } = useHeightReading();
  return (
    <article className={`${cell} ${border}`}>
      <div className="flex h-12 items-end gap-3">
        <ReadingBadge size={size} text="Published" onMeasure={setHeight} />
        <ReadingBadge
          size={size}
          point
          text="In review"
          onMeasure={setHeight}
        />
      </div>
      {/* The name and the height share a line, like a name and its share. */}
      <div className="mt-8 flex items-baseline justify-between gap-3">
        <h3 className="text-heading text-ink">{name}</h3>
        <p className="text-heading text-ink tabular-nums" aria-live="polite">
          {height === null ? "" : `${height}px`}
        </p>
      </div>
      <div className="mt-1 flex">
        <CopyButton code={`size="${size}"`} align="start" />
      </div>
      <p className="mt-4 text-small text-muted-ink">{description}</p>
    </article>
  );
};

// The badge at each size, one cell for each, without a point and with one. Every badge stands
// on the same line, so the heights can be compared.
export const BadgeSizes = function BadgeSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(badgeSizes.length)} sizes. Each height is a multiple of the unit of space, and it is read from the page.`}
      isFlush>
      <div className="grid grow grid-cols-2 max-narrow:grid-cols-1">
        {badgeSizes.map((size, index) => (
          <SizeCell
            key={size.key}
            size={size.key}
            name={size.name}
            description={size.description}
            border={bordersBetween[index] ?? ""}
          />
        ))}
      </div>
    </Section>
  );
};
