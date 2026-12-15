import { measuresForCodeBlock as measures } from "@pcx.agency/design-system/measures/code-block";
import { Fragment } from "react";

import { CodeSnippet } from "./code-snippet";
import { linesHolding, packagePiece } from "./package-code";
import { Row } from "./row";
import { Section, Subheading } from "./section";

// Every example is the real code of the package, read from its source as the page is built, and
// every output is the real output of its command.

const props = packagePiece({
  file: "source/components/toggle.tsx",
  from: "export type ToggleProps",
  to: "  };",
});

const effect = packagePiece({
  file: "source/components/code-highlight.tsx",
  from: "  useEffect(() => {",
  to: "  }, [code, language, key]);",
});

const newMark = packagePiece({
  file: "source/components/icons.tsx",
  from: "export const IconCopy =",
  to: "};",
});

const looks = packagePiece({
  file: "source/components/status-marks.tsx",
  from: "export const statusLooks = {",
  to: "} as const satisfies Record<StatusKey, StatusLook>;",
});

// Every line of a piece, as added.
const everyLineAdded = function everyLineAdded(code: string) {
  return Object.fromEntries(
    code.split("\n").map((_, index) => [index + 1, "added"] as const),
  );
};

const picked = Object.fromEntries(
  linesHolding(looks.code, "mark:").map(
    (line) => [line, "highlighted"] as const,
  ),
);

const generate = `$ node scripts/generate.ts
Wrote tokens/color.tokens.json
Wrote tokens/slate.tokens.json
Wrote tokens/tailwind.tokens.json
Wrote generated/theme.css
Wrote generated/color.ts
Wrote generated/typography.ts
Wrote generated/layout.ts
Wrote assets/pcx-logo.svg
Wrote generated/code-theme-dark.json
Wrote generated/code-theme-light.json`;

const failed = `$ node --test tests/icons.test.ts
ok 2 - a part takes its marks only from the file of the marks
not ok 4 - every mark the parts name is still exported, with its type of props
  expected: 36
  actual: 38`;

const passed = `$ node --test tests/code-block.test.ts
ok 6 - each piece of code takes its role, by a utility of the theme, and no style of its own
ok 8 - the highlighter gives each piece of a TSX line the utility of its role
# tests 8
# pass 8
# fail 0`;

// The line of a piece of output that holds `text`, with its look.
const statusLines = function statusLines(
  code: string,
  text: string,
  variant: "error" | "success",
) {
  return Object.fromEntries(
    linesHolding(code, text).map((line) => [line, variant] as const),
  );
};

// The looks of the block, each shown once, in one row of one structure: its name, what it
// means, and the prop that makes it, over the block live across the row. The looks of code come
// first, then those of a terminal.
export const LooksForCodeBlock = function LooksForCodeBlock() {
  return (
    <Section
      id="looks"
      title="Looks"
      text="One block for code and for a terminal. Each look is shown once, on real code from the package.">
      <Subheading>Code</Subheading>
      <ul className="mt-6 dash-between">
        <Row
          width="full"
          level={4}
          name="A file"
          description={`The header names the file: its mark, its folder in a quiet ink, then its name. The language stands at the end, before the copy button. The header is ${measures.header} pixels tall, over one hairline.`}
          code="<TitleForCodeBlock file>">
          <CodeSnippet
            title="source/components/toggle.tsx"
            label="the props of the toggle"
            language="tsx"
            code={props.code}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="No header"
          description="With no header, the copy button stands over the corner of the code. It shows under the pointer or with the focus inside, and always on a touch screen."
          code="<ActionsForCodeBlock>">
          <CodeSnippet
            label="the import of the toggle"
            language="tsx"
            code={`import { Toggle } from "@pcx.agency/design-system/components/toggle";`}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="Small"
          description={`Less room around the code, ${measures.small.sides} pixels at the sides and ${measures.small.ends} above and below, for one line beside an example.`}
          code='size="small"'>
          <CodeSnippet
            size="small"
            label="the key of the command"
            language="tsx"
            code={'<Key sign="command" />'}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="Line numbers"
          description={`The lines count from where the piece starts in its file. The numbers stand in a column at least ${measures.numbers.width} pixels wide, and a selection never takes them.`}
          code="hasLineNumbers">
          <CodeSnippet
            title="source/components/code-highlight.tsx"
            label="the effect that loads the highlighter"
            language="tsx"
            hasLineNumbers
            startLine={effect.startLine}
            code={effect.code}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="Added lines"
          description={
            <Fragment>
              A wash of the success ink, {measures.wash} percent, and a plus
              sign before each line, so it never rests on color alone. A removed
              line takes the error ink and a minus sign the same way.
            </Fragment>
          }
          code='variant="added"'>
          <CodeSnippet
            title="source/components/icons.tsx"
            label="the mark that copies"
            language="tsx"
            hasLineNumbers
            startLine={newMark.startLine}
            marks={everyLineAdded(newMark.code)}
            code={newMark.code}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="Picked-out lines"
          description={`A wash of the note ink, ${measures.wash} percent, for the lines a page talks about: here, the mark of each status.`}
          code='variant="highlighted"'>
          <CodeSnippet
            title="source/components/status-marks.tsx"
            label="the looks of the statuses"
            language="tsx"
            marks={picked}
            code={looks.code}
          />
        </Row>
      </ul>
      <Subheading>Terminal</Subheading>
      <ul className="mt-6 dash-between">
        <Row
          width="full"
          level={4}
          name="Commands and output"
          description="The header names the terminal by its mark. A command stands after the prompt, and the output under it. The copy button copies the commands alone, never the prompt or the output."
          code={'variant="command"'}>
          <CodeSnippet
            kind="terminal"
            title="Terminal"
            label="the command that makes the files"
            language="bash"
            code={generate}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="Failed"
          description="The header says Failed with the mark of an error. The line that failed takes the error ink, its mark and a flat wash, and the rest of the output stays as it is."
          code='status="error"'>
          <CodeSnippet
            kind="terminal"
            title="Terminal"
            status="error"
            label="the test of the icons"
            language="bash"
            marks={statusLines(failed, "not ok", "error")}
            code={failed}
          />
        </Row>
        <Row
          width="full"
          level={4}
          name="Passed"
          description="The header says Passed with the mark of a success, and the line that says so takes the success ink, its mark and the same flat wash."
          code='status="success"'>
          <CodeSnippet
            kind="terminal"
            title="Terminal"
            status="success"
            label="the test of the code block"
            language="bash"
            marks={statusLines(passed, "# pass", "success")}
            code={passed}
          />
        </Row>
      </ul>
    </Section>
  );
};
