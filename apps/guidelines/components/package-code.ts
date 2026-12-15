import { readFileSync } from "node:fs";
import { join } from "node:path";

// Code from the package itself, read from its source when the page is built, so an example on
// a page is the real code and follows it when it changes. When the file no longer holds the
// lines, the build fails, so a page never shows code the package doesn't have.

type PackagePiece = {
  // The lines of the piece.
  code: string;
  // The number of its first line in the file, so counted lines read as they do in an editor.
  startLine: number;
};

type PropsForPackagePiece = {
  // The file, from the folder of the package, such as "source/components/toggle.tsx".
  file: string;
  // The start of the first line of the piece.
  from: string;
  // The whole of its last line, the first one after `from`, such as "};".
  to: string;
};

const packageFolder = join(process.cwd(), "../../packages/design-system");

export const packagePiece = function packagePiece({
  file,
  from,
  to,
}: PropsForPackagePiece): PackagePiece {
  const lines = readFileSync(join(packageFolder, file), "utf8").split("\n");
  const first = lines.findIndex((line) => line.startsWith(from));
  const last = lines.findIndex((line, index) => index > first && line === to);
  if (first < 0 || last < 0) {
    throw new Error(
      `${file} no longer holds a piece from "${from}" to "${to}". Pick the piece again.`,
    );
  }
  return {
    code: lines.slice(first, last + 1).join("\n"),
    startLine: first + 1,
  };
};

// The numbers of the lines that hold `text`, counted from one, to mark them.
export const linesHolding = function linesHolding(
  code: string,
  text: string,
): number[] {
  return code
    .split("\n")
    .flatMap((line, index) => (line.includes(text) ? [index + 1] : []));
};
