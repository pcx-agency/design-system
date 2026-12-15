import type { PropsForLineForCodeBlock } from "@pcx.agency/design-system/components/code-block";

// The prompt a terminal draws before a command. The code holds it, and the line draws it.
export const prompt = "$ ";

// What the copy button of a snippet copies, so the copy runs where it is pasted. In a terminal
// it is the commands alone, without the prompt or the output. In a file it is the code without
// the lines marked removed, so a change shown before and after copies as the new code.
export const copyForCodeSnippet = function copyForCodeSnippet(
  code: string,
  kind: "file" | "terminal",
  marks: Readonly<Record<number, PropsForLineForCodeBlock["variant"]>>,
): string {
  const rows = code.replace(/\n$/, "").split("\n");
  if (kind === "terminal") {
    return rows
      .filter((row) => row.startsWith(prompt))
      .map((row) => row.slice(prompt.length))
      .join("\n");
  }
  const isRemoved = rows.map((_, index) => marks[index + 1] === "removed");
  return isRemoved.includes(true)
    ? rows.filter((_, index) => !isRemoved[index]).join("\n")
    : code;
};
