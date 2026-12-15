import { Fragment } from "react";

import { rulePieces } from "./rule-pieces";

type RuleListProps = {
  rules: readonly string[];
  // Classes for the list itself, such as the room above it under a heading.
  className?: string;
};

// A code name in a rule, in the code family and its one weight, in the ink of the rule. Measured
// in Chrome, the small letters of JetBrains Mono are a little more than half of its size and
// those of Gilroy half, so the code is 0.92 of the rule, about 20 pixels in a rule of 22, and its
// small letters stand as tall as the words around it. Its line height is one, so it never makes
// the line taller. A name never breaks at its dash, except on a phone, where the path of a
// package is wider than the line and would run past the page, so it breaks anywhere.
const code =
  "font-mono text-[0.92em] leading-none font-medium tracking-(--text-code--letter-spacing) whitespace-nowrap max-phone:whitespace-normal max-phone:[overflow-wrap:anywhere]";

// Rules as large statements, each on a point, with dashed lines between them. What stands
// between two backticks in a rule is drawn as code.
export const RuleList = function RuleList({ rules, className }: RuleListProps) {
  return (
    <ul className={`dash-between ${className ?? ""}`}>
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
