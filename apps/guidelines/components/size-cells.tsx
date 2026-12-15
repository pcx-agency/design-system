import { Fragment } from "react";
import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";
import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

// The columns a section of sizes can have. Each is written out in full, so Tailwind finds it.
const sizeColumns = {
  2: "grid grow grid-cols-2 max-narrow:grid-cols-1",
  3: `grow ${threeCells}`,
} as const;

type SizeSectionProps = {
  text: string;
  columns: keyof typeof sizeColumns;
  children: ReactNode;
};

// The section of the sizes of a part, with its cells side by side. Use it alone where a cell
// needs state of its own, such as the badge, which reads its height from the page.
export const SizeSection = function SizeSection({
  text,
  columns,
  children,
}: SizeSectionProps) {
  return (
    <Section id="sizes" title="Sizes" text={text} isFlush>
      <div className={sizeColumns[columns]}>{children}</div>
    </Section>
  );
};

type PropsForSizeCell = {
  // The part at this size, centered on a line the same height in every cell.
  part: ReactNode;
  name: string;
  // The height as it is written, or an empty string while it is not known. A number and its unit
  // stay two text nodes where the height is known, as the pages drew it before this piece.
  height: ReactNode;
  code: string;
  description: string;
  // The line that parts this cell from the one before it.
  border: string;
  // Whether the height is read from the page after it loads, so a screen reader is told when it
  // arrives. A height that is written from the start changes nothing, and tells nothing.
  isLive?: boolean;
};

// One size: the part, then its name and height on one line, its code and what it is for.
export const SizeCell = function SizeCell({
  part,
  name,
  height,
  code,
  description,
  border,
  isLive = false,
}: PropsForSizeCell) {
  return (
    <article className={`${cell} ${border}`}>
      <div className="flex h-12 items-center gap-3">{part}</div>
      {/* The name and the height share a line, like a name and its share. */}
      <div className="mt-8 flex items-baseline justify-between gap-3">
        <h3 className="text-heading text-ink">{name}</h3>
        <p
          className="text-heading numeral text-ink"
          aria-live={isLive ? "polite" : undefined}>
          {height}
        </p>
      </div>
      <div className="mt-1 flex">
        <CopyButton code={code} align="start" />
      </div>
      <p className="mt-4 text-reading text-pretty text-muted-ink">
        {description}
      </p>
    </article>
  );
};

type SizeEntry = {
  key: string;
  name: string;
  // The height at this size, in pixels.
  height: number;
  description: string;
};

type SizeCellsProps<Entry extends SizeEntry> = {
  text: string;
  sizes: readonly Entry[];
  // The part at one size.
  children: (size: Entry) => ReactNode;
};

// The sizes of a part in three cells, one for each: the part, its name, its height and its code.
// Every part is centered on the same line, so the names, the heights and the codes stand on one
// line across the cells. The pages of the button, the toggle and the button group use it.
export const SizeCells = function SizeCells<Entry extends SizeEntry>({
  text,
  sizes,
  children,
}: SizeCellsProps<Entry>) {
  return (
    <SizeSection text={text} columns={3}>
      {sizes.map((size, index) => (
        <SizeCell
          key={size.key}
          part={children(size)}
          name={size.name}
          height={<Fragment>{size.height}px</Fragment>}
          code={`size="${size.key}"`}
          description={size.description}
          border={bordersBetween[index] ?? ""}
        />
      ))}
    </SizeSection>
  );
};
