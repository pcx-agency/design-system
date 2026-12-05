export type StripItem = {
  key: string;
  // The small figure above the name, such as a weight or a size.
  figure: string;
  name: string;
  // The weight the name is set in, as a CSS value. Without it, the name keeps the weight of its style.
  weight?: string;
};

type TypeStripProps = {
  // What the strip chooses, for assistive technology.
  label: string;
  items: readonly StripItem[];
  // The key of the item that is chosen.
  current: string;
  onChoose: (key: string) => void;
};

// Lines between the cells: five columns, then two below the narrow width.
const borderOf = function borderOf(index: number): string {
  const startsRow = index % 5 === 0;
  const startsNarrowRow = index % 2 === 0;
  if (startsRow) {
    return startsNarrowRow ? "" : "max-narrow:border-l";
  }
  return startsNarrowRow ? "border-l max-narrow:border-l-0" : "border-l";
};

// The choices of a stage, in cells between hairlines, like the facts under an opening.
// Pointing at a cell, or moving the keyboard to it, chooses it.
export const TypeStrip = function TypeStrip({
  label,
  items,
  current,
  onChoose,
}: TypeStripProps) {
  return (
    <ul aria-label={label} className="grid grid-cols-5 max-narrow:grid-cols-2">
      {items.map((item, index) => {
        // A last cell that stands alone in its row takes the whole row.
        const standsAlone = index === items.length - 1 && index % 2 === 0;
        return (
          <li
            key={item.key}
            className={`border-t border-line ${borderOf(index)} ${standsAlone ? "max-narrow:col-span-full" : ""}`}>
            <button
              type="button"
              aria-pressed={item.key === current}
              onPointerEnter={() => onChoose(item.key)}
              onFocus={() => onChoose(item.key)}
              onClick={() => onChoose(item.key)}
              className="group grid w-full gap-2 px-(--pad) pt-5 pb-6 text-left text-muted-ink transition-colors duration-140 hover:text-soft-ink focus-visible:-outline-offset-2 aria-pressed:text-ink max-wide:px-4 max-narrow:px-(--pad)">
              <span className="flex items-center gap-2.5 text-label tabular-nums group-aria-pressed:text-highlight">
                <i
                  className="size-1.5 rounded-full bg-strong-line transition-colors duration-140 group-aria-pressed:bg-highlight"
                  aria-hidden="true"
                />
                {item.figure}
              </span>
              <span
                className="text-sub-heading whitespace-nowrap max-wide:text-small max-wide:font-semi-bold max-narrow:text-sub-heading"
                style={{ fontWeight: item.weight }}>
                {item.name}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};
