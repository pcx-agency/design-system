import { Fragment } from "react";

import { rulePieces } from "./rule-pieces";

type InlineTextProps = { text: string };

// A code name in a sentence takes the code style of the website, in the ink of the page. In the
// reading text of a wide screen it grows with the words around it. A name never breaks at its
// dash, except on a phone, where a long name is wider than the line and would run past the
// page, so it breaks anywhere.
const code =
  "code whitespace-nowrap max-phone:break-all max-phone:whitespace-normal wide:[.text-reading_&]:text-body";

// Words with the code names in them: what stands between two backticks is drawn as code.
export const InlineText = function InlineText({ text }: InlineTextProps) {
  return (
    <Fragment>
      {rulePieces(text).map((piece, index) =>
        piece.isCode ? (
          <code key={index} className={code}>
            {piece.text}
          </code>
        ) : (
          <Fragment key={index}>{piece.text}</Fragment>
        ),
      )}
    </Fragment>
  );
};
