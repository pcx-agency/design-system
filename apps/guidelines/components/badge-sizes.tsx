"use client";

import type { BadgeProps } from "@pcx.agency/design-system/components/badge";
import { Fragment } from "react";

import { badgeSizes } from "./badge-data";
import { ReadingBadge, useHeightReading } from "./badge-measured";
import { inWords } from "./opening-facts";
import { SizeCell, SizeSection } from "./size-cells";
import { bordersBetween } from "./three-cells";

type SizeBoxProps = {
  size: NonNullable<BadgeProps["size"]>;
  name: string;
  description: string;
  border: string;
};

// One size: the badge without a point and with one, on the same line, and the height the
// browser draws.
const BadgeSizeCell = function BadgeSizeCell({
  size,
  name,
  description,
  border,
}: SizeBoxProps) {
  const { height, setHeight } = useHeightReading();
  return (
    <SizeCell
      part={
        <Fragment>
          <ReadingBadge size={size} text="Published" onMeasure={setHeight} />
          <ReadingBadge
            size={size}
            point
            text="In review"
            onMeasure={setHeight}
          />
        </Fragment>
      }
      name={name}
      height={height === null ? "" : `${height}px`}
      code={`size="${size}"`}
      description={description}
      border={border}
      isLive
    />
  );
};

// The badge at each size, one cell for each, without a point and with one. Every badge is
// centered on the same line, so the heights can be compared.
export const BadgeSizes = function BadgeSizes() {
  return (
    <SizeSection
      text={`${inWords(badgeSizes.length)} sizes, and each height is a multiple of the unit of space. The heights are read from the page.`}
      columns={2}>
      {badgeSizes.map((size, index) => (
        <BadgeSizeCell
          key={size.key}
          size={size.key}
          name={size.name}
          description={size.description}
          border={bordersBetween[index] ?? ""}
        />
      ))}
    </SizeSection>
  );
};
