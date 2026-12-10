import { Fragment } from "react";

import { rulePieces } from "./rule-pieces";

type RuleListProps = { rules: readonly string[] };

// A code name in a rule, in the code family and its one weight, in the ink of the rule. Measured
// in Chrome, the small letters of JetBrains Mono are 0.55 of its size and those of Gilroy 0.5, so
// the code is ten elevenths of the rule, 20 pixels in a rule of 22, and its small letters stand
// as tall as the words around it. Its line height is one, so it never makes the line taller. A
// name never breaks at its dash, except on a small phone, where the longest name of a package
// is wider than the line and would run past the page.
const code =
  "font-mono text-[length:calc(1em*10/11)] leading-none font-medium tracking-(--text-code--letter-spacing) whitespace-nowrap max-compact:whitespace-normal";

// Rules as large statements, each on a point, with dashed lines between them. What stands
// between two backticks in a rule is drawn as code.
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
          <span>
            {rulePieces(rule).map((piece, index) =>
              piece.isCode ? (
                <code key={index} className={code}>
                  {piece.text}
                </code>
              ) : (
                <Fragment key={index}>{piece.text}</Fragment>
              ),
            )}
          </span>
        </li>
      ))}
    </ul>
  );
};
