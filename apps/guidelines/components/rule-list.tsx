type RuleListProps = { rules: readonly string[] };

// Rules as large statements, each on a point, with dashed lines between them.
export const RuleList = function RuleList({ rules }: RuleListProps) {
  return (
    <ul className="dash-between">
      {rules.map((rule) => (
        <li
          key={rule}
          className="flex items-start gap-4 py-5 text-heading text-ink first:pt-0 last:pb-0">
          {/* The point stands level with the first line of its rule. */}
          <i
            className="mt-2 point flex-none text-frame-ink"
            aria-hidden="true"
          />
          {rule}
        </li>
      ))}
    </ul>
  );
};
