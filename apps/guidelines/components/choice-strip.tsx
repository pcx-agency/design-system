export type StripItem = {
  key: string;
  // The small figure above the name, such as a weight, a size or a utility.
  figure: string;
  name: string;
  // The weight the name is set in, as a CSS value. Without it, the name keeps the weight of
  // its style.
  weight?: string;
};

type Columns = 4 | 5 | 7;

type ChoiceStripProps = {
  // What the strip chooses, for assistive technology.
  label: string;
  // A figure is a small label in capitals, or a code such as a utility.
  figureStyle?: "label" | "code";
  // How many cells stand in a row above the narrow width. Below it, a row holds two.
  columns?: Columns;
  // The first cell of a row keeps the padding of the frame on its left at every width, so its
  // text lines up with the figure above the strip. Only for a strip whose names are short.
  keepsEdge?: boolean;
  items: readonly StripItem[];
  // The key of the item that is chosen.
  current: string;
  onChoose: (key: string) => void;
};

const grids: Record<Columns, string> = {
  4: "grid-cols-4",
  5: "grid-cols-5",
  7: "grid-cols-7",
};

// Lines between the cells of a row, for the row above the narrow width and the row below it.
const borderOf = function borderOf(index: number, columns: Columns): string {
  const startsRow = index % columns === 0;
  const startsNarrowRow = index % 2 === 0;
  if (startsRow) {
    return startsNarrowRow ? "" : "max-narrow:border-l";
  }
  return startsNarrowRow ? "border-l max-narrow:border-l-0" : "border-l";
};

// The room inside a cell. Seven cells in a row are tight, so only the first cell of a row keeps
// the padding of the frame on its left, where its text lines up with the figure above the strip.
const paddingOf = function paddingOf(
  index: number,
  columns: Columns,
  keepsEdge: boolean,
): string {
  const startsRow = index % columns === 0;
  if (columns === 7) {
    return startsRow
      ? "pr-3 pl-frame-padding max-narrow:px-frame-padding"
      : "px-3 max-narrow:px-frame-padding";
  }
  return keepsEdge && startsRow
    ? "px-frame-padding max-wide:pr-4 max-narrow:px-frame-padding"
    : "px-frame-padding max-wide:px-4 max-narrow:px-frame-padding";
};

// The choices of a stage, in cells between hairlines, like the facts under an opening.
// Pointing at a cell, or moving the keyboard to it, chooses it.
export const ChoiceStrip = function ChoiceStrip({
  label,
  figureStyle = "label",
  columns = 5,
  keepsEdge = false,
  items,
  current,
  onChoose,
}: ChoiceStripProps) {
  const figureText =
    figureStyle === "code" ? "code text-muted-ink" : "text-label tabular-nums";

  return (
    <ul
      aria-label={label}
      className={`grid max-narrow:grid-cols-2 ${grids[columns]}`}>
      {items.map((item, index) => {
        // A last cell that stands alone in its row takes the whole row.
        const standsAlone = index === items.length - 1 && index % 2 === 0;
        return (
          <li
            key={item.key}
            className={`border-t border-line ${borderOf(index, columns)} ${standsAlone ? "max-narrow:col-span-full" : ""}`}>
            <button
              type="button"
              aria-pressed={item.key === current}
              onPointerEnter={() => onChoose(item.key)}
              onFocus={() => onChoose(item.key)}
              onClick={() => onChoose(item.key)}
              className={`group grid w-full gap-2 pt-5 pb-6 text-left text-muted-ink transition-colors duration-motion hover:text-soft-ink focus-visible:-outline-offset-2 aria-pressed:text-ink ${paddingOf(index, columns, keepsEdge)}`}>
              <span
                className={`flex items-center gap-2.5 group-aria-pressed:text-highlight ${figureText}`}>
                <i
                  className="size-1.5 rounded-full bg-strong-line transition-colors duration-motion group-aria-pressed:bg-highlight"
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
