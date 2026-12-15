import {
  ActionsForCodeBlock,
  CodeBlock,
  ContentForCodeBlock,
  CopyButtonForCodeBlock,
  HeaderForCodeBlock,
  LanguageForCodeBlock,
  LineForCodeBlock,
  ResultForCodeBlock,
  TitleForCodeBlock,
} from "@pcx.agency/design-system/components/code-block";
import type {
  PropsForLineForCodeBlock,
  StatusForCodeBlock,
} from "@pcx.agency/design-system/components/code-block";

type CodeSnippetProps = {
  // The code, as many lines as it has. In a terminal, a line that starts with "$ " is a
  // command: the prompt is drawn before it, and a copy takes the commands alone.
  code: string;
  // The language the highlighter reads it in, such as "tsx", "css" or "bash".
  language: string;
  // The file over the code, such as "source/components/button.tsx": its folder stands quiet
  // before its name, and the language stands at the end of the header. In a terminal, the
  // name of the terminal. With no title the block has no header, and its copy button stands
  // over the corner of the code.
  title?: string;
  // Code in a file, or the commands and the output of a terminal.
  kind?: "file" | "terminal";
  // What the code is, for the name of its copy button and of its region, such as "the import
  // of the button".
  label: string;
  // The small size, for one line beside an example.
  size?: "default" | "small";
  // The output of a run that failed or passed: the header says it in a word with its mark.
  status?: StatusForCodeBlock;
  // Count the lines, from `startLine`, such as the line a piece starts on in its file.
  hasLineNumbers?: boolean;
  startLine?: number;
  // Wrap a long line in place of scrolling sideways, for words more than code.
  isWrapping?: boolean;
  // Lines to mark, by their number from one: added, picked out, or a line of output that
  // failed or passed.
  marks?: Readonly<Record<number, PropsForLineForCodeBlock["variant"]>>;
  className?: string;
};

const prompt = "$ ";

// A code snippet of the website: the Code block of the package, with its code colored on the
// server, so a page sends it in color and never sends the highlighter. Next keeps Shiki out of
// its bundle and loads it as it runs, so the highlighter is imported here, when a snippet draws,
// and not at the top of the file: a page that only imports a file that holds a snippet, such as
// the note sections, loads as before.
export const CodeSnippet = async function CodeSnippet({
  code,
  language,
  title,
  kind = "file",
  label,
  size = "default",
  status = "none",
  hasLineNumbers = false,
  startLine = 1,
  isWrapping = false,
  marks = {},
  className,
}: CodeSnippetProps) {
  const isTerminal = kind === "terminal";
  const rows = code.replace(/\n$/, "").split("\n");
  const isCommand = rows.map((row) => isTerminal && row.startsWith(prompt));
  // The prompt is drawn by the line, so the code holds the commands without it.
  const shown = rows
    .map((row, index) => (isCommand[index] ? row.slice(prompt.length) : row))
    .join("\n");
  const toCopy = isTerminal
    ? rows
        .filter((_, index) => isCommand[index])
        .map((row) => row.slice(prompt.length))
        .join("\n")
    : code;
  const highlighted =
    (await import("@pcx.agency/design-system/code-highlighter").then(
      ({ highlightCode }) => highlightCode(shown, language),
    )) ?? shown.split("\n");
  // In a terminal only the commands are code: the output stands plain, as a terminal prints it.
  const lines = isTerminal
    ? highlighted.map((line, index) =>
        isCommand[index] ? line : shown.split("\n")[index],
      )
    : highlighted;
  const copy = <CopyButtonForCodeBlock value={toCopy} label={label} />;
  return (
    <CodeBlock size={size} status={status} className={className}>
      {title === undefined ? (
        <ActionsForCodeBlock>{copy}</ActionsForCodeBlock>
      ) : (
        <HeaderForCodeBlock>
          {isTerminal ? (
            <TitleForCodeBlock kind="terminal">{title}</TitleForCodeBlock>
          ) : (
            <TitleForCodeBlock file={title} />
          )}
          {status === "none" ? (
            isTerminal ? null : (
              <LanguageForCodeBlock>{language}</LanguageForCodeBlock>
            )
          ) : (
            <ResultForCodeBlock />
          )}
          <ActionsForCodeBlock>{copy}</ActionsForCodeBlock>
        </HeaderForCodeBlock>
      )}
      <ContentForCodeBlock
        label={label}
        hasLineNumbers={hasLineNumbers}
        startLine={startLine}
        isWrapping={isWrapping}>
        {lines.map((line, index) => (
          <LineForCodeBlock
            key={index}
            variant={
              marks[index + 1] ?? (isCommand[index] ? "command" : "default")
            }>
            {line}
          </LineForCodeBlock>
        ))}
      </ContentForCodeBlock>
    </CodeBlock>
  );
};
